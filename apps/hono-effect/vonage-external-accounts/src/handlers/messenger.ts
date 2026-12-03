import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'

export const messengerHandler = new Hono()
  .post(
    '/messenger',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access_token: Schema.String.annotate({
            description:
              'This is the Facebook Business Page token. You can obtain the token using one of the following methods:\n\n* Linking your Facebook Business Page to your account [with our Dashboard tool](https://dashboard.nexmo.com/messages/social-channels/facebook-connect)\n* Requesting a Page Access Token using the steps in the [Facebook token reference](https://developers.facebook.com/docs/pages/access-tokens/)\n',
            jsonSchemaExamples: ['myAccessToken'],
          }),
          applications: Schema.optionalKey(
            Schema.Array(Schema.String)
              .check(Schema.isMinLength(0), Schema.isMaxLength(1))
              .annotate({
                description:
                  'Contains a list of application IDs which are linked to the account. <ul> <li>There is just one application allowed per an account.</li> <li>The application type must be type "messages".</li> </ul> For more information see [Application API spec](https://developer.nexmo.com/api/application.v2)',
                jsonSchemaExamples: [['optionalApplicationId']],
              }),
          ),
          external_id: Schema.String.annotate({
            description:
              'This is the unique identifier within the provider\'s domain. In this case it is the Page ID for your Facebook Page. Go to your Facebook Page, click "Settings", click "Messenger platform " scroll down to "Messenger link" to find your Page ID.',
            jsonSchemaExamples: ['12345678'],
          }),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom account name',
              jsonSchemaExamples: ['optionalName'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/messenger/:external_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ external_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/messenger/:external_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ external_id: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/messenger/:external_id',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ external_id: Schema.String }))),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          access_token: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['updatedAccessToken'] }),
          ),
          applications: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['newApplicationId']] }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The new account name',
              jsonSchemaExamples: ['newName'],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
