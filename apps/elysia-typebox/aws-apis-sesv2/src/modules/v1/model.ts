import { t, type UnwrapSchema } from 'elysia'
import {
  DkimSigningKeyLengthSchema,
  PrivateKeySchema,
  SelectorSchema,
} from '../../components/schemas'

export const V1Model = {
  PutEmailIdentityDkimSigningAttributesParams: t.Object({
    EmailIdentity: t.String({ minLength: 1 }),
  }),
  PutEmailIdentityDkimSigningAttributesHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  PutEmailIdentityDkimSigningAttributesBody: t.Object({
    SigningAttributesOrigin: t.UnionEnum(['AWS_SES', 'EXTERNAL'], {
      description:
        '<p>The method to use to configure DKIM for the identity. There are the following possible values:</p> <ul> <li> <p> <code>AWS_SES</code> – Configure DKIM for the identity by using <a href="https://docs.aws.amazon.com/ses/latest/DeveloperGuide/easy-dkim.html">Easy DKIM</a>.</p> </li> <li> <p> <code>EXTERNAL</code> – Configure DKIM for the identity by using Bring Your Own DKIM (BYODKIM).</p> </li> </ul>',
      default: undefined,
    }),
    SigningAttributes: t.Optional(
      t.Object(
        {
          DomainSigningSelector: t.Optional(t.Intersect([SelectorSchema, t.Unknown()])),
          DomainSigningPrivateKey: t.Optional(t.Intersect([PrivateKeySchema, t.Unknown()])),
          NextSigningKeyLength: t.Optional(t.Intersect([DkimSigningKeyLengthSchema, t.Unknown()])),
        },
        {
          description:
            'An object that contains configuration for Bring Your Own DKIM (BYODKIM), or, for Easy DKIM',
        },
      ),
    ),
  }),
} as const

export type V1Model = { [k in keyof typeof V1Model]: UnwrapSchema<(typeof V1Model)[k]> }
