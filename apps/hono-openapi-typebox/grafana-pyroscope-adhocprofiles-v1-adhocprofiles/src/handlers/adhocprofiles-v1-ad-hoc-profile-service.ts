import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AdhocprofilesV1AdHocProfilesDiffRequestSchema,
  AdhocprofilesV1AdHocProfilesDiffResponseSchema,
  AdhocprofilesV1AdHocProfilesGetRequestSchema,
  AdhocprofilesV1AdHocProfilesGetResponseSchema,
  AdhocprofilesV1AdHocProfilesListRequestSchema,
  AdhocprofilesV1AdHocProfilesListResponseSchema,
  AdhocprofilesV1AdHocProfilesUploadRequestSchema,
  ConnectProtocolVersionSchema,
  ConnectErrorSchema,
} from '../components'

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

export const adhocprofilesV1AdHocProfileServiceHandler = new Hono()
  .post(
    '/adhocprofiles.v1.AdHocProfileService/Diff',
    describeRoute({
      tags: ['adhocprofiles.v1.AdHocProfileService'],
      summary: 'Computes a diff flamegraph from two previously uploaded profiles.',
      description: 'Computes a diff flamegraph from two previously uploaded profiles.',
      operationId: 'adhocprofiles.v1.AdHocProfileService.Diff',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AdhocprofilesV1AdHocProfilesDiffResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'connect-protocol-version': ConnectProtocolVersionSchema,
          'connect-timeout-ms': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AdhocprofilesV1AdHocProfilesDiffRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/adhocprofiles.v1.AdHocProfileService/Get',
    describeRoute({
      tags: ['adhocprofiles.v1.AdHocProfileService'],
      summary:
        'Retrieves a profile from the underlying store by id and an optional sample type. The response is similar to the one  for the upload method.',
      description:
        'Retrieves a profile from the underlying store by id and an optional sample type. The response is similar to the one\n for the upload method.',
      operationId: 'adhocprofiles.v1.AdHocProfileService.Get',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AdhocprofilesV1AdHocProfilesGetResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'connect-protocol-version': ConnectProtocolVersionSchema,
          'connect-timeout-ms': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AdhocprofilesV1AdHocProfilesGetRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/adhocprofiles.v1.AdHocProfileService/List',
    describeRoute({
      tags: ['adhocprofiles.v1.AdHocProfileService'],
      summary: 'Retrieves a list of profiles found in the underlying store.',
      description: 'Retrieves a list of profiles found in the underlying store.',
      operationId: 'adhocprofiles.v1.AdHocProfileService.List',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AdhocprofilesV1AdHocProfilesListResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'connect-protocol-version': ConnectProtocolVersionSchema,
          'connect-timeout-ms': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AdhocprofilesV1AdHocProfilesListRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/adhocprofiles.v1.AdHocProfileService/Upload',
    describeRoute({
      tags: ['adhocprofiles.v1.AdHocProfileService'],
      summary:
        'Upload a profile to the underlying store. The request contains a name and a base64 encoded pprof file. The response  contains a generated unique identifier, a flamegraph and a list of found sample types within the profile.',
      description:
        'Upload a profile to the underlying store. The request contains a name and a base64 encoded pprof file. The response\n contains a generated unique identifier, a flamegraph and a list of found sample types within the profile.',
      operationId: 'adhocprofiles.v1.AdHocProfileService.Upload',
      responses: {
        '200': {
          description: 'Success',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(AdhocprofilesV1AdHocProfilesGetResponseSchema)),
            },
          },
        },
        default: {
          description: 'Error',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConnectErrorSchema)) },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'connect-protocol-version': ConnectProtocolVersionSchema,
          'connect-timeout-ms': Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(AdhocprofilesV1AdHocProfilesUploadRequestSchema)),
    (c) => { throw new Error('Not implemented') },
  )
