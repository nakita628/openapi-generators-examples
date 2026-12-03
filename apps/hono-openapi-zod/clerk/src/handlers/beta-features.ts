import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import * as z from 'zod'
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
      z.strictObject({
        restricted_to_allowlist: z
          .boolean()
          .nullable()
          .default(false)
          .meta({
            description:
              'Whether sign up is restricted to email addresses, phone numbers and usernames that are on the allowlist.',
          })
          .exactOptional(),
        from_email_address: z
          .string()
          .nullable()
          .meta({
            description:
              'The local part of the email address from which authentication-related emails (e.g. OTP code, magic links) will be sent.\nOnly alphanumeric values are allowed.\nNote that this value should contain only the local part of the address (e.g. `foo` for `foo@example.com`).',
          })
          .exactOptional(),
        progressive_sign_up: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Enable the Progressive Sign Up algorithm. This feature is deprecated, please contact support if you need assistance.',
          })
          .exactOptional(),
        test_mode: z
          .boolean()
          .nullable()
          .meta({
            description:
              'Toggles test mode for this instance, allowing the use of test email addresses and phone numbers.\nDefaults to true for development instances.',
          })
          .exactOptional(),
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
      z.strictObject({
        home_url: z
          .string()
          .meta({
            description: 'The new home URL of the production instance e.g. https://www.example.com',
          })
          .exactOptional(),
        is_secondary: z
          .boolean()
          .meta({ description: 'Whether the domain is a secondary app.' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
