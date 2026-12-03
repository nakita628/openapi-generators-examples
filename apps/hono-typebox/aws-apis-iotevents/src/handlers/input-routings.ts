import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { IotEventsInputIdentifierSchema, IotSiteWiseInputIdentifierSchema } from '../components'

export const inputRoutingsHandler = new Hono().post(
  '/input-routings',
  tbValidator(
    'header',
    Type.Object({
      'x-amz-content-sha256': Type.Optional(Type.String()),
      'x-amz-date': Type.Optional(Type.String()),
      'x-amz-algorithm': Type.Optional(Type.String()),
      'x-amz-credential': Type.Optional(Type.String()),
      'x-amz-security-token': Type.Optional(Type.String()),
      'x-amz-signature': Type.Optional(Type.String()),
      'x-amz-signedheaders': Type.Optional(Type.String()),
    }),
  ),
  tbValidator(
    'json',
    Type.Object({
      inputIdentifier: Type.Object(
        {
          iotEventsInputIdentifier: Type.Optional(
            Type.Intersect([
              IotEventsInputIdentifierSchema,
              Type.Any({ description: ' The identifier of the input routed to AWS IoT Events. ' }),
            ]),
          ),
          iotSiteWiseInputIdentifier: Type.Optional(
            Type.Intersect([
              IotSiteWiseInputIdentifierSchema,
              Type.Any({
                description: ' The identifer of the input routed from AWS IoT SiteWise. ',
              }),
            ]),
          ),
        },
        { description: ' The identifer of the input. ' },
      ),
      maxResults: Type.Optional(
        Type.Integer({
          minimum: 1,
          maximum: 250,
          description: ' The maximum number of results to be returned per request. ',
        }),
      ),
      nextToken: Type.Optional(
        Type.String({
          description: ' The token that you can use to return the next set of results. ',
        }),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
