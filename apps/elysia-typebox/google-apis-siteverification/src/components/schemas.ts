import { t } from 'elysia'

export const SiteVerificationWebResourceGettokenRequestSchema = t.Object({
  site: t.Optional(
    t.Object(
      {
        identifier: t.Optional(
          t.String({
            description:
              'The site identifier. If the type is set to SITE, the identifier is a URL. If the type is set to INET_DOMAIN, the site identifier is a domain name.',
          }),
        ),
        type: t.Optional(
          t.String({
            description:
              'The type of resource to be verified. Can be SITE or INET_DOMAIN (domain name).',
          }),
        ),
      },
      { description: 'The site for which a verification token will be generated.' },
    ),
  ),
  verificationMethod: t.Optional(
    t.String({
      description:
        "The verification method that will be used to verify this site. For sites, 'FILE' or 'META' methods may be used. For domains, only 'DNS' may be used.",
    }),
  ),
})

export const SiteVerificationWebResourceGettokenResponseSchema = t.Object({
  method: t.Optional(
    t.String({
      description:
        'The verification method to use in conjunction with this token. For FILE, the token should be placed in the top-level directory of the site, stored inside a file of the same name. For META, the token should be placed in the HEAD tag of the default page that is loaded for the site. For DNS, the token should be placed in a TXT record of the domain.',
    }),
  ),
  token: t.Optional(
    t.String({
      description:
        'The verification token. The token must be placed appropriately in order for verification to succeed.',
    }),
  ),
})

export const SiteVerificationWebResourceResourceSchema = t.Object({
  id: t.Optional(
    t.String({
      description:
        'The string used to identify this site. This value should be used in the "id" portion of the REST URL for the Get, Update, and Delete operations.',
    }),
  ),
  owners: t.Optional(
    t.Array(t.String(), { description: 'The email addresses of all verified owners.' }),
  ),
  site: t.Optional(
    t.Object(
      {
        identifier: t.Optional(
          t.String({
            description:
              'The site identifier. If the type is set to SITE, the identifier is a URL. If the type is set to INET_DOMAIN, the site identifier is a domain name.',
          }),
        ),
        type: t.Optional(
          t.String({ description: 'The site type. Can be SITE or INET_DOMAIN (domain name).' }),
        ),
      },
      { description: 'The address and type of a site that is verified or will be verified.' },
    ),
  ),
})

export const SiteVerificationWebResourceListResponseSchema = t.Object({
  items: t.Optional(
    t.Array(SiteVerificationWebResourceResourceSchema, {
      description: 'The list of sites that are owned by the authenticated user.',
    }),
  ),
})
