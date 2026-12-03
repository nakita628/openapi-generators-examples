import { Elysia } from 'elysia'
import {
  CitySchema,
  CityNoDescriptionSchema,
  CountryExtendedSchema,
  CountryShortSchema,
  ErrorSchema,
  FailureStatusCodeSchema,
  IntlComponentsSchema,
  IntlVerIdSchema,
  IntlVerificationSchema,
  IntlVerificationBaseSchema,
  IntlVerificationWritableSchema,
  MultipleComponentsIntlSchema,
  PostalCodeSchema,
  PrimaryLineSchema,
  PrimaryNumberSchema,
  RecipientSchema,
  SecondaryLineSchema,
  SingleLineAddressIntlSchema,
  StateSchema,
  StreetNameSchema,
} from '../../components/schemas'
import { IntlVerificationsModel } from './model'

export const intlVerifications = new Elysia()
  .model({
    City: CitySchema,
    CityNoDescription: CityNoDescriptionSchema,
    CountryExtended: CountryExtendedSchema,
    CountryShort: CountryShortSchema,
    Error: ErrorSchema,
    FailureStatusCode: FailureStatusCodeSchema,
    IntlComponents: IntlComponentsSchema,
    IntlVerId: IntlVerIdSchema,
    IntlVerification: IntlVerificationSchema,
    IntlVerificationBase: IntlVerificationBaseSchema,
    IntlVerificationWritable: IntlVerificationWritableSchema,
    MultipleComponentsIntl: MultipleComponentsIntlSchema,
    PostalCode: PostalCodeSchema,
    PrimaryLine: PrimaryLineSchema,
    PrimaryNumber: PrimaryNumberSchema,
    Recipient: RecipientSchema,
    SecondaryLine: SecondaryLineSchema,
    SingleLineAddressIntl: SingleLineAddressIntlSchema,
    State: StateSchema,
    StreetName: StreetNameSchema,
  })
  .post('/intl_verifications', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: IntlVerificationsModel.intl_verificationHeaders,
    body: 'IntlVerificationWritable',
    response: { 200: 'IntlVerification', default: 'Error' },
    detail: {
      tags: ['Intl Verifications'],
      summary: 'Single Verify',
      description:
        'Verify an international (except US or US territories) address _with a live API key_. Requests to this endpoint with a test API key will return a dummy response based on the primary line you input.',
      operationId: 'intl_verification',
    },
  })
