import { Elysia } from 'elysia'
import {
  CodedErrorSchema,
  CodedErrorBaseSchema,
  IgnoredParametersUnsupportedSchema,
  JsonResponseBaseSchema,
  JsonSuccessSchema,
  JsonSuccessBaseSchema,
} from '../../components/schemas'
import { RemotesModel } from './model'

export const remotes = new Elysia()
  .model({
    CodedError: CodedErrorSchema,
    CodedErrorBase: CodedErrorBaseSchema,
    IgnoredParametersUnsupported: IgnoredParametersUnsupportedSchema,
    JsonResponseBase: JsonResponseBaseSchema,
    JsonSuccess: JsonSuccessSchema,
    JsonSuccessBase: JsonSuccessBaseSchema,
  })
  .post('/remotes/push/e2ee/register', ({ body }) => { throw new Error('Not implemented') }, {
    body: RemotesModel.registerRemotePushDeviceBody,
    response: {
      200: 'JsonSuccess',
      400: RemotesModel.registerRemotePushDeviceResponse400,
      403: RemotesModel.registerRemotePushDeviceResponse403,
    },
    detail: {
      tags: ['mobile'],
      summary: 'Register E2EE push device to bouncer',
      description:
        'Register a push device to bouncer to receive end-to-end encrypted\nmobile push notifications.\n\nSelf-hosted servers use this endpoint to asynchronously register\na push device to the bouncer server after receiving a request from\nthe mobile client to [register E2EE push device](/api/register-push-device).\n\nIt is not meant to be used by mobile clients directly.\n\n**Changes**: New in Zulip 11.0 (feature level 406).\n',
      operationId: 'register-remote-push-device',
    },
  })
