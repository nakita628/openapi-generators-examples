import { Elysia } from 'elysia'
import {
  IgnoredParametersUnsupportedSchema,
  JsonResponseBaseSchema,
  JsonSuccessBaseSchema,
} from '../../components/schemas'
import { ThumbnailModel } from './model'

export const thumbnail = new Elysia()
  .model({
    IgnoredParametersUnsupported: IgnoredParametersUnsupportedSchema,
    JsonResponseBase: JsonResponseBaseSchema,
    JsonSuccessBase: JsonSuccessBaseSchema,
  })
  .get('/thumbnail/status/:realm_id_str/:filename', ({ params }) => { throw new Error('Not implemented') }, {
    params: ThumbnailModel.checkThumbnailStatusParams,
    response: { 200: ThumbnailModel.checkThumbnailStatusResponse200 },
    detail: {
      tags: ['messages'],
      summary: 'Check thumbnail status',
      description:
        'Check whether a thumbnail exists for a specific file uploaded by a user.\nThis endpoint is intended to be polled by clients to determine when\nthumbnail generation is complete.\n\n**Changes**: New in Zulip 12.0 (feature level 479).\n',
      operationId: 'check-thumbnail-status',
    },
  })
