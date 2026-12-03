import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const storageCommitmentHandler = new Hono()
  .get(
    '/storage-commitment/:id',
    describeRoute({
      deprecated: false,
      description:
        'Get the storage commitment report whose identifier is provided in the URL: https://book.orthanc-server.com/users/storage-commitment.html#storage-commitment-scu',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {},
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object(
                    {
                      Failures: Type.Optional(
                        Type.Array(Type.Object({}), {
                          description:
                            'List of failures that have been encountered during the storage commitment request',
                        }),
                      ),
                      RemoteAET: Type.Optional(
                        Type.String({ description: 'AET of the remote DICOM modality' }),
                      ),
                      Status: Type.Optional(
                        Type.String({
                          description:
                            'Can be `Success`, `Failure`, or `Pending` (the latter means that no report has been received yet)',
                        }),
                      ),
                      Success: Type.Optional(
                        Type.Array(Type.Object({}), {
                          description:
                            'List of DICOM instances that have been acknowledged by the remote modality, each one is reported as a JSON object containing the `SOPClassUID` and `SOPInstanceUID` DICOM tags',
                        }),
                      ),
                    },
                    { description: '' },
                  ),
                ),
              ),
            },
          },
          description: '',
        },
      },
      summary: 'Get storage commitment report',
      tags: ['Networking'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/storage-commitment/:id/remove',
    describeRoute({
      deprecated: false,
      description:
        'Remove out of Orthanc, the DICOM instances that have been reported to have been properly received the storage commitment report whose identifier is provided in the URL. This is only possible if the `Status` of the storage commitment report is `Success`. https://book.orthanc-server.com/users/storage-commitment.html#removing-the-instances',
      responses: { '200': { description: '' } },
      summary: 'Remove after storage commitment',
      tags: ['Networking'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
