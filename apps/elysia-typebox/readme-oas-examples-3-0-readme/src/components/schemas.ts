import { t } from 'elysia'

export const BaseErrorSchema = t.Object({
  error: t.Optional(t.String({ description: 'An error code unique to the error received.' })),
  message: t.Optional(t.String({ description: 'The reason why the error occured.' })),
  suggestion: t.Optional(
    t.String({ description: 'A helpful suggestion for how to alleviate the error.' }),
  ),
  docs: t.Optional(
    t.String({
      format: 'url',
      example: 'https://docs.readme.com/logs/6883d0ee-cf79-447a-826f-a48f7d5bdf5f',
      description:
        'A [ReadMe Metrics](https://readme.com/metrics/) log URL where you can see more information the request that you made. If we have metrics URLs unavailable for your request, this URL will be a URL to our API Reference.',
    }),
  ),
  help: t.Optional(
    t.String({
      example: 'If you need help, email support@readme.io',
      description:
        'Information on where you can receive additional assistance from our wonderful support team.',
    }),
  ),
  poem: t.Optional(
    t.Array(t.String(), {
      example: [
        "If you're seeing this error,",
        "Things didn't quite go the way we hoped.",
        'When we tried to process your request,',
        "Maybe trying again it'll work—who knows!",
      ],
      description: 'A short poem we wrote you about your error.',
    }),
  ),
})

export const ApplySchema = t.Object({
  name: t.String({ minLength: 1, description: 'Your full name', default: 'Your Name' }),
  email: t.String({
    format: 'email',
    description: 'A valid email we can reach you at.',
    default: 'you@example.com',
  }),
  job: t.UnionEnum(
    [
      'Front End Engineer',
      'Full Stack Engineer',
      'Head of Product',
      'Head of Solutions Engineering',
      'Product Designer',
    ],
    {
      description: "The job you're looking to apply for (https://readme.com/careers).",
      default: 'Front End Engineer',
    },
  ),
  pronouns: t.Optional(
    t.String({ description: 'Learn more at https://lgbtlifecenter.org/pronouns/' }),
  ),
  linkedin: t.Optional(
    t.String({ format: 'url', description: 'What have you been up to the past few years?' }),
  ),
  github: t.Optional(
    t.String({
      format: 'url',
      description: 'Or Bitbucket, Gitlab or anywhere else your code is hosted!',
    }),
  ),
  coverLetter: t.Optional(t.String({ description: 'What should we know about you?' })),
  dontReallyApply: t.Optional(
    t.Boolean({
      description: 'Want to play with the API but not actually apply? Set this to true.',
      default: false,
    }),
  ),
})

export const CategorySchema = t.Object({
  title: t.Optional(
    t.String({
      description: 'A short title for the category. This is what will show in the sidebar.',
    }),
  ),
  type: t.Optional(
    t.UnionEnum(['reference', 'guide'], {
      description:
        'A category can be part of your reference or guide documentation, which is determined by this field.',
      default: 'guide',
    }),
  ),
})

export const ChangelogSchema = t.Object({
  title: t.String({ description: 'Title of the changelog.' }),
  type: t.Optional(
    t.UnionEnum(['', 'added', 'fixed', 'improved', 'deprecated', 'removed'], { default: '' }),
  ),
  body: t.String({ description: 'Body content of the changelog.' }),
  hidden: t.Optional(t.Boolean({ description: 'Visibility of the changelog.', default: true })),
})

export const CondensedProjectDataSchema = t.Object({
  name: t.Optional(t.String()),
  subdomain: t.Optional(t.String()),
  jwtSecret: t.Optional(t.String()),
  baseUrl: t.Optional(
    t.String({
      format: 'url',
      description:
        'The base URL for the project. If the project is not running under a custom domain, it will be `https://projectSubdomain.readme.io`, otherwise it can either be or `https://example.com` or, in the case of an enterprise child project `https://example.com/projectSubdomain`.',
    }),
  ),
  plan: t.Optional(t.String()),
})

export const CustomPageSchema = t.Object({
  title: t.String({ description: 'Title of the custom page.' }),
  body: t.Optional(t.String({ description: 'Body formatted in Markdown (displayed by default).' })),
  html: t.Optional(
    t.String({
      description: 'Body formatted in HTML (sanitized, only displayed if `htmlmode` is **true**).',
    }),
  ),
  htmlmode: t.Optional(
    t.Boolean({
      description:
        '**true** if `html` should be displayed, **false** if `body` should be displayed.',
      default: false,
    }),
  ),
  hidden: t.Optional(t.Boolean({ description: 'Visibility of the custom page.', default: true })),
})

export const DocSchemaPostSchema = t.Union([t.Unknown(), t.Unknown()])

export const DocSchemaPutSchema = t.Object({
  title: t.Optional(t.String({ description: 'Title of the page.' })),
  type: t.Optional(
    t.UnionEnum(['basic', 'error', 'link'], {
      description:
        'Type of the page. The available types all show up under the /docs/ URL path of your docs project (also known as the "guides" section). Can be "basic" (most common), "error" (page desribing an API error), or "link" (page that redirects to an external link).',
      default: undefined,
    }),
  ),
  body: t.Optional(
    t.String({
      description:
        'Body content of the page, formatted in [ReadMe-flavored Markdown](https://docs.readme.com/rdmd/docs).',
    }),
  ),
  category: t.Optional(
    t.String({
      description:
        'Category ID of the page, which you can get through [the **Get all categories** endpoint](https://docs.readme.com/main/reference/getcategories).',
    }),
  ),
  hidden: t.Optional(t.Boolean({ description: 'Visibility of the page.' })),
  order: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 999,
      description: 'The position of the page in your project sidebar.',
    }),
  ),
  parentDoc: t.Optional(
    t.String({ description: "The parent doc's ID, if the page is a subpage." }),
  ),
  error: t.Optional(
    t.Object({
      code: t.Optional(t.String({ description: 'The error code for docs with the "error" type.' })),
    }),
  ),
  categorySlug: t.Optional(
    t.String({
      description:
        'The slug of the category this page is associated with. You can get this through [the **Get all categories** endpoint](https://docs.readme.com/main/reference/getcategories). This field is an alternative to the `category` field.',
    }),
  ),
  parentDocSlug: t.Optional(
    t.String({
      description:
        'If this page is a subpage, this field will be the slug of the parent document. You can get this through https://docs.readme.com/main/reference/docs#getdoc. This field is an alternative to the `parentDoc` field.',
    }),
  ),
})

export const DocSchemaResponseSchema = t.Object({
  title: t.Optional(t.String({ description: 'Title of the page.' })),
  type: t.Optional(
    t.UnionEnum(['basic', 'error', 'link'], {
      description:
        'Type of the page. The available types all show up under the /docs/ URL path of your docs project (also known as the "guides" section). Can be "basic" (most common), "error" (page desribing an API error), or "link" (page that redirects to an external link).',
      default: undefined,
    }),
  ),
  body: t.Optional(
    t.String({
      description:
        'Body content of the page, formatted in [ReadMe-flavored Markdown](https://docs.readme.com/rdmd/docs).',
    }),
  ),
  category: t.Optional(
    t.String({
      description:
        'Category ID of the page, which you can get through [the **Get all categories** endpoint](https://docs.readme.com/main/reference/getcategories).',
    }),
  ),
  hidden: t.Optional(t.Boolean({ description: 'Visibility of the page.' })),
  order: t.Optional(
    t.Integer({
      maximum: 9007199254740991,
      example: 999,
      description: 'The position of the page in your project sidebar.',
    }),
  ),
  parentDoc: t.Optional(
    t.String({ description: "The parent doc's ID, if the page is a subpage." }),
  ),
  error: t.Optional(
    t.Object({
      code: t.Optional(t.String({ description: 'The error code for docs with the "error" type.' })),
    }),
  ),
})

export const VersionSchema = t.Object({
  version: t.String({ description: 'Semantic Version' }),
  codename: t.Optional(t.String({ description: 'Dubbed name of version.' })),
  from: t.String({ description: 'Semantic Version to use as the base fork.' }),
  is_stable: t.Optional(t.Boolean({ description: 'Should this be the **main** version?' })),
  is_beta: t.Optional(t.Boolean({ default: true })),
  is_hidden: t.Optional(t.Boolean({ description: 'Should this be publically accessible?' })),
  is_deprecated: t.Optional(
    t.Boolean({ description: 'Should this be deprecated? Only allowed in PUT operations.' }),
  ),
})

export const JobOpeningSchema = t.Object({
  slug: t.Optional(
    t.String({
      example: 'api-engineer',
      description: 'A slugified version of the job opening title.',
    }),
  ),
  title: t.Optional(
    t.String({ example: 'API Engineer', description: 'The job opening position.' }),
  ),
  description: t.Optional(
    t.String({
      description: 'The description for this open position. This content is formatted as HTML.',
    }),
  ),
  pullquote: t.Optional(
    t.String({
      example: 'Deeply knowledgeable of the web, HTTP, and the API space.',
      description: 'A short pullquote for the open position.',
    }),
  ),
  location: t.Optional(
    t.String({ example: 'Remote', description: 'Where this position is located at.' }),
  ),
  department: t.Optional(
    t.String({
      example: 'Engineering',
      description: "The internal organization you'll be working in.",
    }),
  ),
  url: t.Optional(
    t.String({ format: 'url', description: 'The place where you can apply for the position!' }),
  ),
})

export const ErrorAPIKEYEMPTYSchema = t.Intersect([
  BaseErrorSchema,
  t.Object({ error: t.Optional(t.String({ default: 'APIKEY_EMPTY' })) }),
])

export const ErrorAPIKEYMISMATCHSchema = t.Intersect([
  BaseErrorSchema,
  t.Object({ error: t.Optional(t.String({ default: 'APIKEY_MISMATCH' })) }),
])

export const ErrorAPIKEYNOTFOUNDSchema = t.Intersect([
  BaseErrorSchema,
  t.Object({ error: t.Optional(t.String({ default: 'APIKEY_NOTFOUND' })) }),
])

export const ErrorAPPLYINVALIDEMAILSchema = t.Intersect([
  BaseErrorSchema,
  t.Object({ error: t.Optional(t.String({ default: 'APPLY_INVALID_EMAIL' })) }),
])

export const ErrorAPPLYINVALIDJOBSchema = t.Intersect([
  BaseErrorSchema,
  t.Object({ error: t.Optional(t.String({ default: 'APPLY_INVALID_JOB' })) }),
])

export const ErrorAPPLYINVALIDNAMESchema = t.Intersect([
  BaseErrorSchema,
  t.Object({ error: t.Optional(t.String({ default: 'APPLY_INVALID_NAME' })) }),
])

export const ErrorCATEGORYINVALIDSchema = t.Intersect([
  BaseErrorSchema,
  t.Object({ error: t.Optional(t.String({ default: 'CATEGORY_INVALID' })) }),
])

export const ErrorCATEGORYNOTFOUNDSchema = t.Intersect([
  BaseErrorSchema,
  t.Object({ error: t.Optional(t.String({ default: 'CATEGORY_NOTFOUND' })) }),
])

export const ErrorCHANGELOGINVALIDSchema = t.Intersect([
  BaseErrorSchema,
  t.Object({ error: t.Optional(t.String({ default: 'CHANGELOG_INVALID' })) }),
])

export const ErrorCHANGELOGNOTFOUNDSchema = t.Intersect([
  BaseErrorSchema,
  t.Object({ error: t.Optional(t.String({ default: 'CHANGELOG_NOTFOUND' })) }),
])

export const ErrorCUSTOMPAGEINVALIDSchema = t.Intersect([
  BaseErrorSchema,
  t.Object({ error: t.Optional(t.String({ default: 'CUSTOMPAGE_INVALID' })) }),
])

export const ErrorCUSTOMPAGENOTFOUNDSchema = t.Intersect([
  BaseErrorSchema,
  t.Object({ error: t.Optional(t.String({ default: 'CUSTOMPAGE_NOTFOUND' })) }),
])

export const ErrorDOCINVALIDSchema = t.Intersect([
  BaseErrorSchema,
  t.Object({ error: t.Optional(t.String({ default: 'DOC_INVALID' })) }),
])

export const ErrorDOCNOTFOUNDSchema = t.Intersect([
  BaseErrorSchema,
  t.Object({ error: t.Optional(t.String({ default: 'DOC_NOTFOUND' })) }),
])

export const ErrorENDPOINTNOTFOUNDSchema = t.Intersect([
  BaseErrorSchema,
  t.Object({ error: t.Optional(t.String({ default: 'ENDPOINT_NOTFOUND' })) }),
])

export const ErrorINTERNALERRORSchema = t.Intersect([
  BaseErrorSchema,
  t.Object({ error: t.Optional(t.String({ default: 'INTERNAL_ERROR' })) }),
])

export const ErrorPROJECTNEEDSSTAGINGSchema = t.Intersect([
  BaseErrorSchema,
  t.Object({ error: t.Optional(t.String({ default: 'PROJECT_NEEDSSTAGING' })) }),
])

export const ErrorPROJECTNOTFOUNDSchema = t.Intersect([
  BaseErrorSchema,
  t.Object({ error: t.Optional(t.String({ default: 'PROJECT_NOTFOUND' })) }),
])

export const ErrorRATELIMITEDSchema = t.Intersect([
  BaseErrorSchema,
  t.Object({ error: t.Optional(t.String({ default: 'RATE_LIMITED' })) }),
])

export const ErrorREGISTRYINVALIDSchema = t.Intersect([
  BaseErrorSchema,
  t.Object({ error: t.Optional(t.String({ default: 'REGISTRY_INVALID' })) }),
])

export const ErrorREGISTRYNOTFOUNDSchema = t.Intersect([
  BaseErrorSchema,
  t.Object({ error: t.Optional(t.String({ default: 'REGISTRY_NOTFOUND' })) }),
])

export const ErrorSPECFILEEMPTYSchema = t.Intersect([
  BaseErrorSchema,
  t.Object({ error: t.Optional(t.String({ default: 'SPEC_FILE_EMPTY' })) }),
])

export const ErrorSPECIDDUPLICATESchema = t.Intersect([
  BaseErrorSchema,
  t.Object({ error: t.Optional(t.String({ default: 'SPEC_ID_DUPLICATE' })) }),
])

export const ErrorSPECIDINVALIDSchema = t.Intersect([
  BaseErrorSchema,
  t.Object({ error: t.Optional(t.String({ default: 'SPEC_ID_INVALID' })) }),
])

export const ErrorSPECINVALIDSchema = t.Intersect([
  BaseErrorSchema,
  t.Object({ error: t.Optional(t.String({ default: 'SPEC_INVALID' })) }),
])

export const ErrorSPECINVALIDSCHEMASchema = t.Intersect([
  BaseErrorSchema,
  t.Object({ error: t.Optional(t.String({ default: 'SPEC_INVALID_SCHEMA' })) }),
])

export const ErrorSPECNOTFOUNDSchema = t.Intersect([
  BaseErrorSchema,
  t.Object({ error: t.Optional(t.String({ default: 'SPEC_NOTFOUND' })) }),
])

export const ErrorSPECTIMEOUTSchema = t.Intersect([
  BaseErrorSchema,
  t.Object({ error: t.Optional(t.String({ default: 'SPEC_TIMEOUT' })) }),
])

export const ErrorSPECVERSIONNOTFOUNDSchema = t.Intersect([
  BaseErrorSchema,
  t.Object({ error: t.Optional(t.String({ default: 'SPEC_VERSION_NOTFOUND' })) }),
])

export const ErrorUNEXPECTEDERRORSchema = t.Intersect([
  BaseErrorSchema,
  t.Object({ error: t.Optional(t.String({ default: 'UNEXPECTED_ERROR' })) }),
])

export const ErrorVERSIONCANTDEMOTESTABLESchema = t.Intersect([
  BaseErrorSchema,
  t.Object({ error: t.Optional(t.String({ default: 'VERSION_CANT_DEMOTE_STABLE' })) }),
])

export const ErrorVERSIONCANTREMOVESTABLESchema = t.Intersect([
  BaseErrorSchema,
  t.Object({ error: t.Optional(t.String({ default: 'VERSION_CANT_REMOVE_STABLE' })) }),
])

export const ErrorVERSIONDUPLICATESchema = t.Intersect([
  BaseErrorSchema,
  t.Object({ error: t.Optional(t.String({ default: 'VERSION_DUPLICATE' })) }),
])

export const ErrorVERSIONEMPTYSchema = t.Intersect([
  BaseErrorSchema,
  t.Object({ error: t.Optional(t.String({ default: 'VERSION_EMPTY' })) }),
])

export const ErrorVERSIONFORKEMPTYSchema = t.Intersect([
  BaseErrorSchema,
  t.Object({ error: t.Optional(t.String({ default: 'VERSION_FORK_EMPTY' })) }),
])

export const ErrorVERSIONFORKNOTFOUNDSchema = t.Intersect([
  BaseErrorSchema,
  t.Object({ error: t.Optional(t.String({ default: 'VERSION_FORK_NOTFOUND' })) }),
])

export const ErrorVERSIONINVALIDSchema = t.Intersect([
  BaseErrorSchema,
  t.Object({ error: t.Optional(t.String({ default: 'VERSION_INVALID' })) }),
])

export const ErrorVERSIONNOTFOUNDSchema = t.Intersect([
  BaseErrorSchema,
  t.Object({ error: t.Optional(t.String({ default: 'VERSION_NOTFOUND' })) }),
])
