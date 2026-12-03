import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  ConnectProtocolVersionSchema,
  DebuginfoV1alpha1DeleteDebuginfoRequestSchema,
  DebuginfoV1alpha1ListDebuginfoRequestSchema,
  DebuginfoV1alpha1ShouldInitiateUploadRequestSchema,
  DebuginfoV1alpha1UploadFinishedRequestSchema,
} from '../components'

export const debuginfoV1alpha1DebuginfoServiceHandler = new Hono()
  .post(
    '/debuginfo.v1alpha1.DebuginfoService/DeleteDebuginfo',
    tbValidator(
      'header',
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
    tbValidator('json', DebuginfoV1alpha1DeleteDebuginfoRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/debuginfo.v1alpha1.DebuginfoService/ListDebuginfo',
    tbValidator(
      'header',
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
    tbValidator('json', DebuginfoV1alpha1ListDebuginfoRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/debuginfo.v1alpha1.DebuginfoService/ShouldInitiateUpload',
    tbValidator(
      'header',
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
    tbValidator('json', DebuginfoV1alpha1ShouldInitiateUploadRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/debuginfo.v1alpha1.DebuginfoService/UploadFinished',
    tbValidator(
      'header',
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
    tbValidator('json', DebuginfoV1alpha1UploadFinishedRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
