import { Elysia } from 'elysia'
import {
  ClientExceptionSchema,
  InvalidParameterExceptionSchema,
  PutAccountSettingDefaultRequestSchema,
  PutAccountSettingDefaultResponseSchema,
  ServerExceptionSchema,
  SettingSchema,
  SettingNameSchema,
  StringSchema,
} from '../../components/schemas'
import { XAmzTargetAmazonec2containerservicev20141113PutaccountsettingdefaultModel } from './model'

export const xAmzTargetAmazonec2containerservicev20141113Putaccountsettingdefault = new Elysia()
  .model({
    ClientException: ClientExceptionSchema,
    InvalidParameterException: InvalidParameterExceptionSchema,
    PutAccountSettingDefaultRequest: PutAccountSettingDefaultRequestSchema,
    PutAccountSettingDefaultResponse: PutAccountSettingDefaultResponseSchema,
    ServerException: ServerExceptionSchema,
    Setting: SettingSchema,
    SettingName: SettingNameSchema,
    String: StringSchema,
  })
  .post(
    '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.PutAccountSettingDefault',
    ({ headers, body }) => { throw new Error('Not implemented') },
    {
      headers:
        XAmzTargetAmazonec2containerservicev20141113PutaccountsettingdefaultModel.PutAccountSettingDefaultHeaders,
      body: 'PutAccountSettingDefaultRequest',
      response: {
        200: 'PutAccountSettingDefaultResponse',
        480: 'ServerException',
        481: 'ClientException',
        482: 'InvalidParameterException',
      },
      detail: {
        tags: [],
        description:
          'Modifies an account setting for all users on an account for whom no individual account setting has been specified. Account settings are set on a per-Region basis.',
        operationId: 'PutAccountSettingDefault',
      },
    },
  )
