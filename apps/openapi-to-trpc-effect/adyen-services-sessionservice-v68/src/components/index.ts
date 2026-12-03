import { Schema } from 'effect'

export const CreateSessionRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    merchantAccount: Schema.String.annotate({
      description: 'The unique identifier of your merchant account.',
    }),
    setupToken: Schema.String.check(
      Schema.makeFilter((input) => [...input].length <= 50000, {
        expected: 'a string of at most 50000 characters',
      }),
    ).annotate({
      description:
        'The setup token provided by the POS Mobile SDK. \n- When using the Android POS Mobile SDK, obtain the token through the `AuthenticationService.authenticate(setupToken)` callback of `AuthenticationService`. \n- When using the iOS POS Mobile SDK, obtain the token through the `PaymentServiceDelegate.register(with:)` callback of `PaymentServiceDelegate`.',
    }),
    store: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the store that you want to process transactions for.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['merchantAccount', 'setupToken', 'store'].includes(key)),
  ),
)

export type CreateSessionRequestSchema = Schema.Schema.Type<typeof CreateSessionRequestSchema>

export const CreateSessionResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    id: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique identifier of the session.' }),
    ),
    installationId: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the SDK installation. If you create the [Terminal API](https://docs.adyen.com/point-of-sale/design-your-integration/terminal-api/) transaction request on your backend, use this as the `POIID` in the `MessageHeader` of the request.',
      }),
    ),
    merchantAccount: Schema.optionalKey(
      Schema.String.annotate({ description: 'The unique identifier of your merchant account.' }),
    ),
    sdkData: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The data that the SDK uses to authenticate responses from the Adyen payments platform. Pass this value to your POS app.',
      }),
    ),
    store: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The unique identifier of the store that you want to process transactions for.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['id', 'installationId', 'merchantAccount', 'sdkData', 'store'].includes(key),
    ),
  ),
)

export type CreateSessionResponseSchema = Schema.Schema.Type<typeof CreateSessionResponseSchema>
