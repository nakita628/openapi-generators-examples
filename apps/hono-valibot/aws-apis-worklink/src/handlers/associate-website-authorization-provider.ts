import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const associateWebsiteAuthorizationProviderHandler = new Hono().post(
  '/associateWebsiteAuthorizationProvider',
  sValidator(
    'header',
    v.partial(
      v.object({
        'x-amz-content-sha256': v.string(),
        'x-amz-date': v.string(),
        'x-amz-algorithm': v.string(),
        'x-amz-credential': v.string(),
        'x-amz-security-token': v.string(),
        'x-amz-signature': v.string(),
        'x-amz-signedheaders': v.string(),
      }),
    ),
  ),
  sValidator(
    'json',
    v.object({
      FleetArn: v.pipe(
        v.pipe(v.string(), v.minCodePoints(20), v.maxCodePoints(2048)),
        v.description('The ARN of the fleet.'),
      ),
      AuthorizationProviderType: v.pipe(
        v.literal('SAML'),
        v.description('The authorization provider type.'),
      ),
      DomainName: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^[a-zA-Z0-9]?((?!-)([A-Za-z0-9-]*[A-Za-z0-9])\.)+[a-zA-Z0-9]+$/),
            v.minCodePoints(1),
            v.maxCodePoints(253),
          ),
          v.description(
            'The domain name of the authorization provider. This applies only to SAML-based authorization providers.',
          ),
        ),
      ),
    }),
  ),
  (c) => { throw new Error('Not implemented') },
)
