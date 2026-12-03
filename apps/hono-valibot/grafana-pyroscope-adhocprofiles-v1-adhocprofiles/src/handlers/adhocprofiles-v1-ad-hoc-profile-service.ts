import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  AdhocprofilesV1AdHocProfilesDiffRequestSchema,
  AdhocprofilesV1AdHocProfilesGetRequestSchema,
  AdhocprofilesV1AdHocProfilesListRequestSchema,
  AdhocprofilesV1AdHocProfilesUploadRequestSchema,
} from '../components'

export const adhocprofilesV1AdHocProfileServiceHandler = new Hono()
  .post(
    '/adhocprofiles.v1.AdHocProfileService/Diff',
    sValidator(
      'header',
      v.object({
        'connect-protocol-version': v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', enum: [1] }),
            v.transform((input) => Number(input)),
            v.literal(1),
          ),
          v.description('Define the version of the Connect protocol'),
        ),
        'connect-timeout-ms': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Define the timeout, in ms'),
          ),
        ),
      }),
    ),
    sValidator('json', AdhocprofilesV1AdHocProfilesDiffRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/adhocprofiles.v1.AdHocProfileService/Get',
    sValidator(
      'header',
      v.object({
        'connect-protocol-version': v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', enum: [1] }),
            v.transform((input) => Number(input)),
            v.literal(1),
          ),
          v.description('Define the version of the Connect protocol'),
        ),
        'connect-timeout-ms': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Define the timeout, in ms'),
          ),
        ),
      }),
    ),
    sValidator('json', AdhocprofilesV1AdHocProfilesGetRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/adhocprofiles.v1.AdHocProfileService/List',
    sValidator(
      'header',
      v.object({
        'connect-protocol-version': v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', enum: [1] }),
            v.transform((input) => Number(input)),
            v.literal(1),
          ),
          v.description('Define the version of the Connect protocol'),
        ),
        'connect-timeout-ms': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Define the timeout, in ms'),
          ),
        ),
      }),
    ),
    sValidator('json', AdhocprofilesV1AdHocProfilesListRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/adhocprofiles.v1.AdHocProfileService/Upload',
    sValidator(
      'header',
      v.object({
        'connect-protocol-version': v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number', enum: [1] }),
            v.transform((input) => Number(input)),
            v.literal(1),
          ),
          v.description('Define the version of the Connect protocol'),
        ),
        'connect-timeout-ms': v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              v.metadata({ type: 'number' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.finite(),
            ),
            v.description('Define the timeout, in ms'),
          ),
        ),
      }),
    ),
    sValidator('json', AdhocprofilesV1AdHocProfilesUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
