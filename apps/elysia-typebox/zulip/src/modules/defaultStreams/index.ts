import { Elysia } from 'elysia'
import {
  CodedErrorSchema,
  CodedErrorBaseSchema,
  IgnoredParametersUnsupportedSchema,
  InvalidChannelErrorSchema,
  JsonResponseBaseSchema,
  JsonSuccessSchema,
  JsonSuccessBaseSchema,
} from '../../components/schemas'
import { DefaultStreamsModel } from './model'

export const defaultStreams = new Elysia()
  .model({
    CodedError: CodedErrorSchema,
    CodedErrorBase: CodedErrorBaseSchema,
    IgnoredParametersUnsupported: IgnoredParametersUnsupportedSchema,
    InvalidChannelError: InvalidChannelErrorSchema,
    JsonResponseBase: JsonResponseBaseSchema,
    JsonSuccess: JsonSuccessSchema,
    JsonSuccessBase: JsonSuccessBaseSchema,
  })
  .post('/default_streams', ({ body }) => { throw new Error('Not implemented') }, {
    body: DefaultStreamsModel.addDefaultStreamBody,
    response: { 200: 'JsonSuccess', 400: DefaultStreamsModel.addDefaultStreamResponse400 },
    detail: {
      tags: ['channels'],
      summary: 'Add a default channel',
      description:
        'Add a channel to the set of [default channels][default-channels]\nfor new users joining the organization.\n\n[default-channels]: /help/set-default-channels-for-new-users\n',
      operationId: 'add-default-stream',
    },
  })
  .delete('/default_streams', ({ body }) => { throw new Error('Not implemented') }, {
    body: DefaultStreamsModel.removeDefaultStreamBody,
    response: { 200: 'JsonSuccess', 400: DefaultStreamsModel.removeDefaultStreamResponse400 },
    detail: {
      tags: ['channels'],
      summary: 'Remove a default channel',
      description:
        'Remove a channel from the set of [default channels][default-channels]\nfor new users joining the organization.\n\n[default-channels]: /help/set-default-channels-for-new-users\n',
      operationId: 'remove-default-stream',
    },
  })
