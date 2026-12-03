import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Effect, Schema } from 'effect'
import {
  ClerkErrorsResponse,
  UnprocessableEntityResponse,
  PaymentRequiredResponse,
  InstanceSettingsResponse,
} from '../components'

export const betaFeaturesHandler = new Hono()
  .patch(
    '/beta_features/instance_settings',
    describeRoute({
      operationId: 'UpdateInstanceAuthConfig',
      summary: 'Update instance settings',
      description: 'Updates the settings of an instance',
      tags: ['Beta Features'],
      responses: {
        '200': InstanceSettingsResponse,
        '402': PaymentRequiredResponse,
        '422': UnprocessableEntityResponse,
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            restricted_to_allowlist: Schema.NullOr(Schema.Boolean)
              .pipe(Schema.withDecodingDefault(Effect.succeed(false)))
              .annotate({
                description:
                  'Whether sign up is restricted to email addresses, phone numbers and usernames that are on the allowlist.',
              }),
            from_email_address: Schema.optionalKey(
              Schema.NullOr(Schema.String).annotate({
                description:
                  'The local part of the email address from which authentication-related emails (e.g. OTP code, magic links) will be sent.\nOnly alphanumeric values are allowed.\nNote that this value should contain only the local part of the address (e.g. `foo` for `foo@example.com`).',
              }),
            ),
            progressive_sign_up: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({
                description:
                  'Enable the Progressive Sign Up algorithm. This feature is deprecated, please contact support if you need assistance.',
              }),
            ),
            test_mode: Schema.optionalKey(
              Schema.NullOr(Schema.Boolean).annotate({
                description:
                  'Toggles test mode for this instance, allowing the use of test email addresses and phone numbers.\nDefaults to true for development instances.',
              }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) =>
              [
                'restricted_to_allowlist',
                'from_email_address',
                'progressive_sign_up',
                'test_mode',
              ].includes(key),
            ),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/beta_features/domain',
    describeRoute({
      deprecated: true,
      operationId: 'UpdateProductionInstanceDomain',
      summary: 'Update production instance domain',
      description:
        "Change the domain of a production instance.\n\nChanging the domain requires updating the [DNS records](https://clerk.com/docs/deployments/overview#dns-records) accordingly, deploying new [SSL certificates](https://clerk.com/docs/deployments/overview#deploy-certificates), updating your Social Connection's redirect URLs and setting the new keys in your code.\n\nWARNING: Changing your domain will invalidate all current user sessions (i.e. users will be logged out). Also, while your application is being deployed, a small downtime is expected to occur.\n\nReturns 403 `domain_managed_by_integration` for applications in a Vercel-managed workspace; change the domain from the Vercel integration instead.",
      tags: ['Beta Features'],
      responses: {
        '202': { description: 'Accepted' },
        '400': ClerkErrorsResponse,
        '403': ClerkErrorsResponse,
        '422': ClerkErrorsResponse,
      },
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.StructWithRest(
          Schema.Struct({
            home_url: Schema.optionalKey(
              Schema.String.annotate({
                description:
                  'The new home URL of the production instance e.g. https://www.example.com',
              }),
            ),
            is_secondary: Schema.optionalKey(
              Schema.Boolean.annotate({ description: 'Whether the domain is a secondary app.' }),
            ),
          }),
          [Schema.Record(Schema.String, Schema.Unknown)],
        ).check(
          Schema.makeFilter((input) =>
            Object.keys(input).every((key) => ['home_url', 'is_secondary'].includes(key)),
          ),
        ),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
