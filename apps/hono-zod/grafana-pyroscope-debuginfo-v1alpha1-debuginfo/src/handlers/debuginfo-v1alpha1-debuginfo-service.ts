import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  DebuginfoV1alpha1DeleteDebuginfoRequestSchema,
  DebuginfoV1alpha1ListDebuginfoRequestSchema,
  DebuginfoV1alpha1ShouldInitiateUploadRequestSchema,
  DebuginfoV1alpha1UploadFinishedRequestSchema,
} from '../components'

export const debuginfoV1alpha1DebuginfoServiceHandler = new Hono()
  .post(
    '/debuginfo.v1alpha1.DebuginfoService/DeleteDebuginfo',
    sValidator(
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
    sValidator('json', DebuginfoV1alpha1DeleteDebuginfoRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/debuginfo.v1alpha1.DebuginfoService/ListDebuginfo',
    sValidator(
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
    sValidator('json', DebuginfoV1alpha1ListDebuginfoRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/debuginfo.v1alpha1.DebuginfoService/ShouldInitiateUpload',
    sValidator(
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
    sValidator('json', DebuginfoV1alpha1ShouldInitiateUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/debuginfo.v1alpha1.DebuginfoService/UploadFinished',
    sValidator(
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
    sValidator('json', DebuginfoV1alpha1UploadFinishedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
