import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
import { WebhookV1Schema } from '../components'

export const webhookHandler = new Hono()
  .get(
    '/webhook',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/webhook',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(WebhookV1Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/webhook',
    sValidator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          authorization: Schema.String.annotate({
            jsonSchemaExamples: [
              'Bearer r_prod_NbrnTP3fAbnFbmOHnKYaXRvj7uff0LYTH8xIZM1JRcoreogrNwwmq6OLkTkx9NIQ',
            ],
          }),
          'revolut-api-timestamp': Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1783616701644'] }),
          ),
          'revolut-api-signature': Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'XVZerlAdz6IyfC5jidsDqJf4AO8g1dx5BwFMUwO4DmoJqXrj/Q5VPOk3pf4cJl9B9cGgBNAzao9bsv/O2ADuDg==',
              ],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
