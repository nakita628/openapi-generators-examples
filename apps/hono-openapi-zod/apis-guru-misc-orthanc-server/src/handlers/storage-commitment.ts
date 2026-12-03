import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'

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
                z
                  .object({
                    Failures: z
                      .array(z.object({}))
                      .meta({
                        description:
                          'List of failures that have been encountered during the storage commitment request',
                      })
                      .exactOptional(),
                    RemoteAET: z
                      .string()
                      .meta({ description: 'AET of the remote DICOM modality' })
                      .exactOptional(),
                    Status: z
                      .string()
                      .meta({
                        description:
                          'Can be `Success`, `Failure`, or `Pending` (the latter means that no report has been received yet)',
                      })
                      .exactOptional(),
                    Success: z
                      .array(z.object({}))
                      .meta({
                        description:
                          'List of DICOM instances that have been acknowledged by the remote modality, each one is reported as a JSON object containing the `SOPClassUID` and `SOPInstanceUID` DICOM tags',
                      })
                      .exactOptional(),
                  })
                  .meta({ description: '' }),
              ),
            },
          },
          description: '',
        },
      },
      summary: 'Get storage commitment report',
      tags: ['Networking'],
    }),
    validator('param', z.object({ id: z.string() })),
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
    validator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
