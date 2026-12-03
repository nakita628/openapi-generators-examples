import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AdhocprofilesV1AdHocProfilesDiffRequestSchema,
  AdhocprofilesV1AdHocProfilesDiffResponseSchema,
  AdhocprofilesV1AdHocProfilesGetRequestSchema,
  AdhocprofilesV1AdHocProfilesGetResponseSchema,
  AdhocprofilesV1AdHocProfilesListRequestSchema,
  AdhocprofilesV1AdHocProfilesListResponseSchema,
  AdhocprofilesV1AdHocProfilesUploadRequestSchema,
  ConnectErrorSchema,
} from '../components'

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
              schema: resolver(AdhocprofilesV1AdHocProfilesDiffResponseSchema),
            },
          },
        },
        default: {
          description: 'Error',
          content: { 'application/json': { schema: resolver(ConnectErrorSchema) } },
        },
      },
    }),
    validator(
      'header',
      z.object({
        'connect-protocol-version': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.literal(1),
          )
          .meta({ description: 'Define the version of the Connect protocol' }),
        'connect-timeout-ms': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Define the timeout, in ms' })
          .exactOptional(),
      }),
    ),
    validator('json', AdhocprofilesV1AdHocProfilesDiffRequestSchema),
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
            'application/json': { schema: resolver(AdhocprofilesV1AdHocProfilesGetResponseSchema) },
          },
        },
        default: {
          description: 'Error',
          content: { 'application/json': { schema: resolver(ConnectErrorSchema) } },
        },
      },
    }),
    validator(
      'header',
      z.object({
        'connect-protocol-version': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.literal(1),
          )
          .meta({ description: 'Define the version of the Connect protocol' }),
        'connect-timeout-ms': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Define the timeout, in ms' })
          .exactOptional(),
      }),
    ),
    validator('json', AdhocprofilesV1AdHocProfilesGetRequestSchema),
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
              schema: resolver(AdhocprofilesV1AdHocProfilesListResponseSchema),
            },
          },
        },
        default: {
          description: 'Error',
          content: { 'application/json': { schema: resolver(ConnectErrorSchema) } },
        },
      },
    }),
    validator(
      'header',
      z.object({
        'connect-protocol-version': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.literal(1),
          )
          .meta({ description: 'Define the version of the Connect protocol' }),
        'connect-timeout-ms': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Define the timeout, in ms' })
          .exactOptional(),
      }),
    ),
    validator('json', AdhocprofilesV1AdHocProfilesListRequestSchema),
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
            'application/json': { schema: resolver(AdhocprofilesV1AdHocProfilesGetResponseSchema) },
          },
        },
        default: {
          description: 'Error',
          content: { 'application/json': { schema: resolver(ConnectErrorSchema) } },
        },
      },
    }),
    validator(
      'header',
      z.object({
        'connect-protocol-version': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.literal(1),
          )
          .meta({ description: 'Define the version of the Connect protocol' }),
        'connect-timeout-ms': z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .meta({ description: 'Define the timeout, in ms' })
          .exactOptional(),
      }),
    ),
    validator('json', AdhocprofilesV1AdHocProfilesUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
