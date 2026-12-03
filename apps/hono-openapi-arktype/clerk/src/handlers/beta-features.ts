import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { type } from 'arktype'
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
      type({
        'restricted_to_allowlist?': type('boolean | null').describe(
          'Whether sign up is restricted to email addresses, phone numbers and usernames that are on the allowlist.',
        ),
        'from_email_address?': type('string | null').describe(
          'The local part of the email address from which authentication-related emails (e.g. OTP code, magic links) will be sent.\nOnly alphanumeric values are allowed.\nNote that this value should contain only the local part of the address (e.g. `foo` for `foo@example.com`).',
        ),
        'progressive_sign_up?': type('boolean | null').describe(
          'Enable the Progressive Sign Up algorithm. This feature is deprecated, please contact support if you need assistance.',
        ),
        'test_mode?': type('boolean | null').describe(
          'Toggles test mode for this instance, allowing the use of test email addresses and phone numbers.\nDefaults to true for development instances.',
        ),
        '+': 'reject',
      }),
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
      type({
        'home_url?': type('string').describe(
          'The new home URL of the production instance e.g. https://www.example.com',
        ),
        'is_secondary?': type('boolean').describe('Whether the domain is a secondary app.'),
        '+': 'reject',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
