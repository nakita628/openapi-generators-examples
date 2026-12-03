import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  MediaRequestBodySchema,
  GenericErrorResponseResponse,
  UploadMediaResponseResponse,
  UploadedMediaResponseResponse,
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

export const whatsappMediaHandler = new Hono()
  .post(
    '/whatsapp_media',
    describeRoute({
      deprecated: false,
      description:
        'Upload media. Accepted media types include image/jpeg, image/png, video/mp4, video/3gpp, audio/aac, audio/ogg.',
      operationId: 'uploadMedia',
      responses: { '200': UploadMediaResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Upload Media',
      tags: ['WhatsApp Media'],
    }),
    validator('form', toStandardSchemaV1(MediaRequestBodySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/whatsapp_media/:whatsapp_user_id/:media_id',
    describeRoute({
      deprecated: false,
      description:
        'Retrieve uploaded media. Media is typically available for 30 days after uploading.',
      responses: { '200': UploadedMediaResponseResponse, default: GenericErrorResponseResponse },
      summary: 'Download Media',
      tags: ['WhatsApp Media'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ whatsapp_user_id: Type.String(), media_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/whatsapp_media/:whatsapp_user_id/:media_id',
    describeRoute({
      deprecated: false,
      description: 'Delete uploaded media.',
      responses: {
        '204': { description: 'Request successful, empty response body.' },
        default: GenericErrorResponseResponse,
      },
      summary: 'Delete Media',
      tags: ['WhatsApp Media'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ whatsapp_user_id: Type.String(), media_id: Type.String() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
