import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const BaseErrorSchema = v.partial(
  v.object({
    error: v.pipe(v.string(), v.description('An error code unique to the error received.')),
    message: v.pipe(v.string(), v.description('The reason why the error occured.')),
    suggestion: v.pipe(
      v.string(),
      v.description('A helpful suggestion for how to alleviate the error.'),
    ),
    docs: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description(
        'A [ReadMe Metrics](https://readme.com/metrics/) log URL where you can see more information the request that you made. If we have metrics URLs unavailable for your request, this URL will be a URL to our API Reference.',
      ),
      v.metadata({
        examples: ['https://docs.readme.com/logs/6883d0ee-cf79-447a-826f-a48f7d5bdf5f'],
      }),
    ),
    help: v.pipe(
      v.string(),
      v.description(
        'Information on where you can receive additional assistance from our wonderful support team.',
      ),
      v.metadata({ examples: ['If you need help, email support@readme.io'] }),
    ),
    poem: v.pipe(
      v.array(v.string()),
      v.description('A short poem we wrote you about your error.'),
      v.metadata({
        examples: [
          [
            "If you're seeing this error,",
            "Things didn't quite go the way we hoped.",
            'When we tried to process your request,',
            "Maybe trying again it'll work—who knows!",
          ],
        ],
      }),
    ),
  }),
)

export type BaseError = v.InferOutput<typeof BaseErrorSchema>

export const ApplySchema = v.object({
  name: v.pipe(
    v.optional(v.pipe(v.string(), v.minCodePoints(1)), 'Your Name'),
    v.description('Your full name'),
  ),
  email: v.pipe(
    v.optional(v.pipe(v.string(), v.email()), 'you@example.com'),
    v.description('A valid email we can reach you at.'),
  ),
  job: v.pipe(
    v.optional(
      v.picklist([
        'Front End Engineer',
        'Full Stack Engineer',
        'Head of Product',
        'Head of Solutions Engineering',
        'Product Designer',
      ]),
      'Front End Engineer',
    ),
    v.description("The job you're looking to apply for (https://readme.com/careers)."),
  ),
  pronouns: v.optional(
    v.pipe(v.string(), v.description('Learn more at https://lgbtlifecenter.org/pronouns/')),
  ),
  linkedin: v.optional(
    v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('What have you been up to the past few years?'),
    ),
  ),
  github: v.optional(
    v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('Or Bitbucket, Gitlab or anywhere else your code is hosted!'),
    ),
  ),
  coverLetter: v.optional(v.pipe(v.string(), v.description('What should we know about you?'))),
  dontReallyApply: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Want to play with the API but not actually apply? Set this to true.'),
  ),
})

export type Apply = v.InferOutput<typeof ApplySchema>

export const CategorySchema = v.object({
  title: v.optional(
    v.pipe(
      v.string(),
      v.description('A short title for the category. This is what will show in the sidebar.'),
    ),
  ),
  type: v.pipe(
    v.optional(v.picklist(['reference', 'guide']), 'guide'),
    v.description(
      'A category can be part of your reference or guide documentation, which is determined by this field.',
    ),
  ),
})

export type Category = v.InferOutput<typeof CategorySchema>

export const ChangelogSchema = v.object({
  title: v.pipe(v.string(), v.description('Title of the changelog.')),
  type: v.optional(v.picklist(['', 'added', 'fixed', 'improved', 'deprecated', 'removed']), ''),
  body: v.pipe(v.string(), v.description('Body content of the changelog.')),
  hidden: v.pipe(v.optional(v.boolean(), true), v.description('Visibility of the changelog.')),
})

export type Changelog = v.InferOutput<typeof ChangelogSchema>

export const CondensedProjectDataSchema = v.partial(
  v.object({
    name: v.string(),
    subdomain: v.string(),
    jwtSecret: v.string(),
    baseUrl: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description(
        'The base URL for the project. If the project is not running under a custom domain, it will be `https://projectSubdomain.readme.io`, otherwise it can either be or `https://example.com` or, in the case of an enterprise child project `https://example.com/projectSubdomain`.',
      ),
    ),
    plan: v.string(),
  }),
)

export type CondensedProjectData = v.InferOutput<typeof CondensedProjectDataSchema>

export const CustomPageSchema = v.object({
  title: v.pipe(v.string(), v.description('Title of the custom page.')),
  body: v.optional(
    v.pipe(v.string(), v.description('Body formatted in Markdown (displayed by default).')),
  ),
  html: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Body formatted in HTML (sanitized, only displayed if `htmlmode` is **true**).',
      ),
    ),
  ),
  htmlmode: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      '**true** if `html` should be displayed, **false** if `body` should be displayed.',
    ),
  ),
  hidden: v.pipe(v.optional(v.boolean(), true), v.description('Visibility of the custom page.')),
})

export type CustomPage = v.InferOutput<typeof CustomPageSchema>

export const DocSchemaPostSchema = v.union([v.any(), v.any()])

export type DocSchemaPost = v.InferOutput<typeof DocSchemaPostSchema>

export const DocSchemaPutSchema = v.partial(
  v.looseObject({
    title: v.pipe(v.string(), v.description('Title of the page.')),
    type: v.pipe(
      v.picklist(['basic', 'error', 'link']),
      v.description(
        'Type of the page. The available types all show up under the /docs/ URL path of your docs project (also known as the "guides" section). Can be "basic" (most common), "error" (page desribing an API error), or "link" (page that redirects to an external link).',
      ),
    ),
    body: v.pipe(
      v.string(),
      v.description(
        'Body content of the page, formatted in [ReadMe-flavored Markdown](https://docs.readme.com/rdmd/docs).',
      ),
    ),
    category: v.pipe(
      v.string(),
      v.description(
        'Category ID of the page, which you can get through [the **Get all categories** endpoint](https://docs.readme.com/main/reference/getcategories).',
      ),
    ),
    hidden: v.pipe(v.boolean(), v.description('Visibility of the page.')),
    order: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The position of the page in your project sidebar.'),
      v.metadata({ examples: [999] }),
    ),
    parentDoc: v.pipe(v.string(), v.description("The parent doc's ID, if the page is a subpage.")),
    error: v.partial(
      v.object({
        code: v.pipe(v.string(), v.description('The error code for docs with the "error" type.')),
      }),
    ),
    categorySlug: v.pipe(
      v.string(),
      v.description(
        'The slug of the category this page is associated with. You can get this through [the **Get all categories** endpoint](https://docs.readme.com/main/reference/getcategories). This field is an alternative to the `category` field.',
      ),
    ),
    parentDocSlug: v.pipe(
      v.string(),
      v.description(
        'If this page is a subpage, this field will be the slug of the parent document. You can get this through https://docs.readme.com/main/reference/docs#getdoc. This field is an alternative to the `parentDoc` field.',
      ),
    ),
  }),
)

export type DocSchemaPut = v.InferOutput<typeof DocSchemaPutSchema>

export const DocSchemaResponseSchema = v.partial(
  v.looseObject({
    title: v.pipe(v.string(), v.description('Title of the page.')),
    type: v.pipe(
      v.picklist(['basic', 'error', 'link']),
      v.description(
        'Type of the page. The available types all show up under the /docs/ URL path of your docs project (also known as the "guides" section). Can be "basic" (most common), "error" (page desribing an API error), or "link" (page that redirects to an external link).',
      ),
    ),
    body: v.pipe(
      v.string(),
      v.description(
        'Body content of the page, formatted in [ReadMe-flavored Markdown](https://docs.readme.com/rdmd/docs).',
      ),
    ),
    category: v.pipe(
      v.string(),
      v.description(
        'Category ID of the page, which you can get through [the **Get all categories** endpoint](https://docs.readme.com/main/reference/getcategories).',
      ),
    ),
    hidden: v.pipe(v.boolean(), v.description('Visibility of the page.')),
    order: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The position of the page in your project sidebar.'),
      v.metadata({ examples: [999] }),
    ),
    parentDoc: v.pipe(v.string(), v.description("The parent doc's ID, if the page is a subpage.")),
    error: v.partial(
      v.object({
        code: v.pipe(v.string(), v.description('The error code for docs with the "error" type.')),
      }),
    ),
  }),
)

export type DocSchemaResponse = v.InferOutput<typeof DocSchemaResponseSchema>

export const VersionSchema = v.object({
  version: v.pipe(v.string(), v.description('Semantic Version')),
  codename: v.optional(v.pipe(v.string(), v.description('Dubbed name of version.'))),
  from: v.pipe(v.string(), v.description('Semantic Version to use as the base fork.')),
  is_stable: v.optional(v.pipe(v.boolean(), v.description('Should this be the **main** version?'))),
  is_beta: v.optional(v.boolean(), true),
  is_hidden: v.optional(
    v.pipe(v.boolean(), v.description('Should this be publically accessible?')),
  ),
  is_deprecated: v.optional(
    v.pipe(
      v.boolean(),
      v.description('Should this be deprecated? Only allowed in PUT operations.'),
    ),
  ),
})

export type Version = v.InferOutput<typeof VersionSchema>

export const JobOpeningSchema = v.partial(
  v.object({
    slug: v.pipe(
      v.string(),
      v.description('A slugified version of the job opening title.'),
      v.metadata({ examples: ['api-engineer'] }),
    ),
    title: v.pipe(
      v.string(),
      v.description('The job opening position.'),
      v.metadata({ examples: ['API Engineer'] }),
    ),
    description: v.pipe(
      v.string(),
      v.description('The description for this open position. This content is formatted as HTML.'),
    ),
    pullquote: v.pipe(
      v.string(),
      v.description('A short pullquote for the open position.'),
      v.metadata({ examples: ['Deeply knowledgeable of the web, HTTP, and the API space.'] }),
    ),
    location: v.pipe(
      v.string(),
      v.description('Where this position is located at.'),
      v.metadata({ examples: ['Remote'] }),
    ),
    department: v.pipe(
      v.string(),
      v.description("The internal organization you'll be working in."),
      v.metadata({ examples: ['Engineering'] }),
    ),
    url: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('The place where you can apply for the position!'),
    ),
  }),
)

export type JobOpening = v.InferOutput<typeof JobOpeningSchema>

export const ErrorAPIKEYEMPTYSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'APIKEY_EMPTY') }),
])

export type ErrorAPIKEYEMPTY = v.InferOutput<typeof ErrorAPIKEYEMPTYSchema>

export const ErrorAPIKEYMISMATCHSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'APIKEY_MISMATCH') }),
])

export type ErrorAPIKEYMISMATCH = v.InferOutput<typeof ErrorAPIKEYMISMATCHSchema>

export const ErrorAPIKEYNOTFOUNDSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'APIKEY_NOTFOUND') }),
])

export type ErrorAPIKEYNOTFOUND = v.InferOutput<typeof ErrorAPIKEYNOTFOUNDSchema>

export const ErrorAPPLYINVALIDEMAILSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'APPLY_INVALID_EMAIL') }),
])

export type ErrorAPPLYINVALIDEMAIL = v.InferOutput<typeof ErrorAPPLYINVALIDEMAILSchema>

export const ErrorAPPLYINVALIDJOBSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'APPLY_INVALID_JOB') }),
])

export type ErrorAPPLYINVALIDJOB = v.InferOutput<typeof ErrorAPPLYINVALIDJOBSchema>

export const ErrorAPPLYINVALIDNAMESchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'APPLY_INVALID_NAME') }),
])

export type ErrorAPPLYINVALIDNAME = v.InferOutput<typeof ErrorAPPLYINVALIDNAMESchema>

export const ErrorCATEGORYINVALIDSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'CATEGORY_INVALID') }),
])

export type ErrorCATEGORYINVALID = v.InferOutput<typeof ErrorCATEGORYINVALIDSchema>

export const ErrorCATEGORYNOTFOUNDSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'CATEGORY_NOTFOUND') }),
])

export type ErrorCATEGORYNOTFOUND = v.InferOutput<typeof ErrorCATEGORYNOTFOUNDSchema>

export const ErrorCHANGELOGINVALIDSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'CHANGELOG_INVALID') }),
])

export type ErrorCHANGELOGINVALID = v.InferOutput<typeof ErrorCHANGELOGINVALIDSchema>

export const ErrorCHANGELOGNOTFOUNDSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'CHANGELOG_NOTFOUND') }),
])

export type ErrorCHANGELOGNOTFOUND = v.InferOutput<typeof ErrorCHANGELOGNOTFOUNDSchema>

export const ErrorCUSTOMPAGEINVALIDSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'CUSTOMPAGE_INVALID') }),
])

export type ErrorCUSTOMPAGEINVALID = v.InferOutput<typeof ErrorCUSTOMPAGEINVALIDSchema>

export const ErrorCUSTOMPAGENOTFOUNDSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'CUSTOMPAGE_NOTFOUND') }),
])

export type ErrorCUSTOMPAGENOTFOUND = v.InferOutput<typeof ErrorCUSTOMPAGENOTFOUNDSchema>

export const ErrorDOCINVALIDSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'DOC_INVALID') }),
])

export type ErrorDOCINVALID = v.InferOutput<typeof ErrorDOCINVALIDSchema>

export const ErrorDOCNOTFOUNDSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'DOC_NOTFOUND') }),
])

export type ErrorDOCNOTFOUND = v.InferOutput<typeof ErrorDOCNOTFOUNDSchema>

export const ErrorENDPOINTNOTFOUNDSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'ENDPOINT_NOTFOUND') }),
])

export type ErrorENDPOINTNOTFOUND = v.InferOutput<typeof ErrorENDPOINTNOTFOUNDSchema>

export const ErrorINTERNALERRORSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'INTERNAL_ERROR') }),
])

export type ErrorINTERNALERROR = v.InferOutput<typeof ErrorINTERNALERRORSchema>

export const ErrorPROJECTNEEDSSTAGINGSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'PROJECT_NEEDSSTAGING') }),
])

export type ErrorPROJECTNEEDSSTAGING = v.InferOutput<typeof ErrorPROJECTNEEDSSTAGINGSchema>

export const ErrorPROJECTNOTFOUNDSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'PROJECT_NOTFOUND') }),
])

export type ErrorPROJECTNOTFOUND = v.InferOutput<typeof ErrorPROJECTNOTFOUNDSchema>

export const ErrorRATELIMITEDSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'RATE_LIMITED') }),
])

export type ErrorRATELIMITED = v.InferOutput<typeof ErrorRATELIMITEDSchema>

export const ErrorREGISTRYINVALIDSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'REGISTRY_INVALID') }),
])

export type ErrorREGISTRYINVALID = v.InferOutput<typeof ErrorREGISTRYINVALIDSchema>

export const ErrorREGISTRYNOTFOUNDSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'REGISTRY_NOTFOUND') }),
])

export type ErrorREGISTRYNOTFOUND = v.InferOutput<typeof ErrorREGISTRYNOTFOUNDSchema>

export const ErrorSPECFILEEMPTYSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'SPEC_FILE_EMPTY') }),
])

export type ErrorSPECFILEEMPTY = v.InferOutput<typeof ErrorSPECFILEEMPTYSchema>

export const ErrorSPECIDDUPLICATESchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'SPEC_ID_DUPLICATE') }),
])

export type ErrorSPECIDDUPLICATE = v.InferOutput<typeof ErrorSPECIDDUPLICATESchema>

export const ErrorSPECIDINVALIDSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'SPEC_ID_INVALID') }),
])

export type ErrorSPECIDINVALID = v.InferOutput<typeof ErrorSPECIDINVALIDSchema>

export const ErrorSPECINVALIDSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'SPEC_INVALID') }),
])

export type ErrorSPECINVALID = v.InferOutput<typeof ErrorSPECINVALIDSchema>

export const ErrorSPECINVALIDSCHEMASchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'SPEC_INVALID_SCHEMA') }),
])

export type ErrorSPECINVALIDSCHEMA = v.InferOutput<typeof ErrorSPECINVALIDSCHEMASchema>

export const ErrorSPECNOTFOUNDSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'SPEC_NOTFOUND') }),
])

export type ErrorSPECNOTFOUND = v.InferOutput<typeof ErrorSPECNOTFOUNDSchema>

export const ErrorSPECTIMEOUTSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'SPEC_TIMEOUT') }),
])

export type ErrorSPECTIMEOUT = v.InferOutput<typeof ErrorSPECTIMEOUTSchema>

export const ErrorSPECVERSIONNOTFOUNDSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'SPEC_VERSION_NOTFOUND') }),
])

export type ErrorSPECVERSIONNOTFOUND = v.InferOutput<typeof ErrorSPECVERSIONNOTFOUNDSchema>

export const ErrorUNEXPECTEDERRORSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'UNEXPECTED_ERROR') }),
])

export type ErrorUNEXPECTEDERROR = v.InferOutput<typeof ErrorUNEXPECTEDERRORSchema>

export const ErrorVERSIONCANTDEMOTESTABLESchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'VERSION_CANT_DEMOTE_STABLE') }),
])

export type ErrorVERSIONCANTDEMOTESTABLE = v.InferOutput<typeof ErrorVERSIONCANTDEMOTESTABLESchema>

export const ErrorVERSIONCANTREMOVESTABLESchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'VERSION_CANT_REMOVE_STABLE') }),
])

export type ErrorVERSIONCANTREMOVESTABLE = v.InferOutput<typeof ErrorVERSIONCANTREMOVESTABLESchema>

export const ErrorVERSIONDUPLICATESchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'VERSION_DUPLICATE') }),
])

export type ErrorVERSIONDUPLICATE = v.InferOutput<typeof ErrorVERSIONDUPLICATESchema>

export const ErrorVERSIONEMPTYSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'VERSION_EMPTY') }),
])

export type ErrorVERSIONEMPTY = v.InferOutput<typeof ErrorVERSIONEMPTYSchema>

export const ErrorVERSIONFORKEMPTYSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'VERSION_FORK_EMPTY') }),
])

export type ErrorVERSIONFORKEMPTY = v.InferOutput<typeof ErrorVERSIONFORKEMPTYSchema>

export const ErrorVERSIONFORKNOTFOUNDSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'VERSION_FORK_NOTFOUND') }),
])

export type ErrorVERSIONFORKNOTFOUND = v.InferOutput<typeof ErrorVERSIONFORKNOTFOUNDSchema>

export const ErrorVERSIONINVALIDSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'VERSION_INVALID') }),
])

export type ErrorVERSIONINVALID = v.InferOutput<typeof ErrorVERSIONINVALIDSchema>

export const ErrorVERSIONNOTFOUNDSchema = v.intersect([
  BaseErrorSchema,
  v.object({ error: v.optional(v.string(), 'VERSION_NOTFOUND') }),
])

export type ErrorVERSIONNOTFOUND = v.InferOutput<typeof ErrorVERSIONNOTFOUNDSchema>

export const SlugParamsSchema = v.string()
export const PageParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
    ),
    '1',
  ),
  v.metadata({ default: 1 }),
)
export const PerPageParamsSchema = v.pipe(
  v.optional(
    v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(1),
      v.maxValue(100),
    ),
    '10',
  ),
  v.metadata({ default: 10 }),
)
export const XReadmeVersionParamsSchema = v.string()
export const VersionIdParamsSchema = v.string()

export const LinkHeaderSchema = v.string()
export const XTotalCountHeaderSchema = v.string()

export const ApiKeySecurityScheme = { type: 'http', scheme: 'basic' }

export const AuthForbiddenResponse = {
  description: 'Unauthorized',
  content: { 'application/json': { schema: v.union([ErrorAPIKEYMISMATCHSchema]) } },
}
export const AuthUnauthorizedResponse = {
  description: 'Unauthorized',
  content: {
    'application/json': { schema: v.union([ErrorAPIKEYEMPTYSchema, ErrorAPIKEYNOTFOUNDSchema]) },
  },
}
export const ErrorAPIKEYEMPTYResponse = {
  description: 'An API key was not supplied.',
  content: { 'application/json': { schema: ErrorAPIKEYEMPTYSchema } },
}
export const ErrorAPIKEYMISMATCHResponse = {
  description: "The API key doesn't match the project.",
  content: { 'application/json': { schema: ErrorAPIKEYMISMATCHSchema } },
}
export const ErrorAPIKEYNOTFOUNDResponse = {
  description: "The API key couldn't be located.",
  content: { 'application/json': { schema: ErrorAPIKEYNOTFOUNDSchema } },
}
export const ErrorAPPLYINVALIDEMAILResponse = {
  description: 'You need to provide a valid email.',
  content: { 'application/json': { schema: ErrorAPPLYINVALIDEMAILSchema } },
}
export const ErrorAPPLYINVALIDJOBResponse = {
  description: 'You need to provide a job.',
  content: { 'application/json': { schema: ErrorAPPLYINVALIDJOBSchema } },
}
export const ErrorAPPLYINVALIDNAMEResponse = {
  description: 'You need to provide a name.',
  content: { 'application/json': { schema: ErrorAPPLYINVALIDNAMESchema } },
}
export const ErrorCATEGORYINVALIDResponse = {
  description: "The category couldn't be saved.",
  content: { 'application/json': { schema: ErrorCATEGORYINVALIDSchema } },
}
export const ErrorCATEGORYNOTFOUNDResponse = {
  description: "The category couldn't be found.",
  content: { 'application/json': { schema: ErrorCATEGORYNOTFOUNDSchema } },
}
export const ErrorCHANGELOGINVALIDResponse = {
  description: "The changelog couldn't be saved.",
  content: { 'application/json': { schema: ErrorCHANGELOGINVALIDSchema } },
}
export const ErrorCHANGELOGNOTFOUNDResponse = {
  description: "The changelog couldn't be found.",
  content: { 'application/json': { schema: ErrorCHANGELOGNOTFOUNDSchema } },
}
export const ErrorCUSTOMPAGEINVALIDResponse = {
  description: "The page couldn't be saved.",
  content: { 'application/json': { schema: ErrorCUSTOMPAGEINVALIDSchema } },
}
export const ErrorCUSTOMPAGENOTFOUNDResponse = {
  description: "The custom page couldn't be found.",
  content: { 'application/json': { schema: ErrorCUSTOMPAGENOTFOUNDSchema } },
}
export const ErrorDOCINVALIDResponse = {
  description: "The doc couldn't be saved.",
  content: { 'application/json': { schema: ErrorDOCINVALIDSchema } },
}
export const ErrorDOCNOTFOUNDResponse = {
  description: "The doc couldn't be found.",
  content: { 'application/json': { schema: ErrorDOCNOTFOUNDSchema } },
}
export const ErrorENDPOINTNOTFOUNDResponse = {
  description: "The endpoint doesn't exist.",
  content: { 'application/json': { schema: ErrorENDPOINTNOTFOUNDSchema } },
}
export const ErrorINTERNALERRORResponse = {
  description: 'An unknown error has occurred.',
  content: { 'application/json': { schema: ErrorINTERNALERRORSchema } },
}
export const ErrorPROJECTNEEDSSTAGINGResponse = {
  description: 'The project does not have staging enabled.',
  content: { 'application/json': { schema: ErrorPROJECTNEEDSSTAGINGSchema } },
}
export const ErrorPROJECTNOTFOUNDResponse = {
  description: "The project couldn't be found.",
  content: { 'application/json': { schema: ErrorPROJECTNOTFOUNDSchema } },
}
export const ErrorRATELIMITEDResponse = {
  description: 'The request has been rate limited.',
  content: { 'application/json': { schema: ErrorRATELIMITEDSchema } },
}
export const ErrorREGISTRYINVALIDResponse = {
  description: "The registry entry couldn't be found.",
  content: { 'application/json': { schema: ErrorREGISTRYINVALIDSchema } },
}
export const ErrorREGISTRYNOTFOUNDResponse = {
  description: "The registry entry couldn't be found.",
  content: { 'application/json': { schema: ErrorREGISTRYNOTFOUNDSchema } },
}
export const ErrorSPECFILEEMPTYResponse = {
  description: "A spec file wasn't included.",
  content: { 'application/json': { schema: ErrorSPECFILEEMPTYSchema } },
}
export const ErrorSPECIDDUPLICATEResponse = {
  description: 'The spec ID already tied to another version.',
  content: { 'application/json': { schema: ErrorSPECIDDUPLICATESchema } },
}
export const ErrorSPECIDINVALIDResponse = {
  description: "The spec ID isn't valid.",
  content: { 'application/json': { schema: ErrorSPECIDINVALIDSchema } },
}
export const ErrorSPECINVALIDResponse = {
  description: "The uploaded spec isn't valid JSON or YAML.",
  content: { 'application/json': { schema: ErrorSPECINVALIDSchema } },
}
export const ErrorSPECINVALIDSCHEMAResponse = {
  description: 'The uploaded spec has OpenAPI validation errors.',
  content: { 'application/json': { schema: ErrorSPECINVALIDSCHEMASchema } },
}
export const ErrorSPECNOTFOUNDResponse = {
  description: "The spec couldn't be found.",
  content: { 'application/json': { schema: ErrorSPECNOTFOUNDSchema } },
}
export const ErrorSPECTIMEOUTResponse = {
  description: 'The spec upload timed out.',
  content: { 'application/json': { schema: ErrorSPECTIMEOUTSchema } },
}
export const ErrorSPECVERSIONNOTFOUNDResponse = {
  description: "The spec version couldn't be found.",
  content: { 'application/json': { schema: ErrorSPECVERSIONNOTFOUNDSchema } },
}
export const ErrorUNEXPECTEDERRORResponse = {
  description: 'An unknown error has occurred.',
  content: { 'application/json': { schema: ErrorUNEXPECTEDERRORSchema } },
}
export const ErrorVERSIONCANTDEMOTESTABLEResponse = {
  description: "A stable version can't be demoted.",
  content: { 'application/json': { schema: ErrorVERSIONCANTDEMOTESTABLESchema } },
}
export const ErrorVERSIONCANTREMOVESTABLEResponse = {
  description: "A stable version can't be removed.",
  content: { 'application/json': { schema: ErrorVERSIONCANTREMOVESTABLESchema } },
}
export const ErrorVERSIONDUPLICATEResponse = {
  description: 'The version already exists.',
  content: { 'application/json': { schema: ErrorVERSIONDUPLICATESchema } },
}
export const ErrorVERSIONEMPTYResponse = {
  description: 'No version was supplied.',
  content: { 'application/json': { schema: ErrorVERSIONEMPTYSchema } },
}
export const ErrorVERSIONFORKEMPTYResponse = {
  description: 'New versions need to be forked from an existing version.',
  content: { 'application/json': { schema: ErrorVERSIONFORKEMPTYSchema } },
}
export const ErrorVERSIONFORKNOTFOUNDResponse = {
  description: "The version couldn't be found.",
  content: { 'application/json': { schema: ErrorVERSIONFORKNOTFOUNDSchema } },
}
export const ErrorVERSIONINVALIDResponse = {
  description: 'The version is invalid.',
  content: { 'application/json': { schema: ErrorVERSIONINVALIDSchema } },
}
export const ErrorVERSIONNOTFOUNDResponse = {
  description: "The version couldn't be found.",
  content: { 'application/json': { schema: ErrorVERSIONNOTFOUNDSchema } },
}

export const getApiRegistryUuidHandler = defineHandler({
  param: v.object({ uuid: v.string() }),
  response: v.object({}),
})

export const getApiSpecificationHandler = defineHandler({
  query: v.object({
    perPage: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
  }),
  header: v.partial(v.object({ 'x-readme-version': v.string() })),
})

export const postApiSpecificationHandler = defineHandler({
  header: v.partial(v.object({ 'x-readme-version': v.string() })),
  form: v.partial(
    v.object({
      spec: v.pipe(v.file(), v.description('OpenAPI/Swagger file. We accept JSON or YAML.')),
    }),
  ),
})

export const putApiSpecificationIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  form: v.partial(
    v.object({
      spec: v.pipe(v.file(), v.description('OpenAPI/Swagger file. We accept JSON or YAML.')),
    }),
  ),
})

export const deleteApiSpecificationIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
})

export const getApplyHandler = defineHandler({ response: v.array(JobOpeningSchema) })

export const postApplyHandler = defineHandler({ json: ApplySchema })

export const getCategoriesHandler = defineHandler({
  query: v.object({
    perPage: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
  }),
  header: v.partial(v.object({ 'x-readme-version': v.string() })),
})

export const postCategoriesHandler = defineHandler({
  header: v.partial(v.object({ 'x-readme-version': v.string() })),
  json: v.intersect([CategorySchema, v.any()]),
})

export const getCategoriesSlugHandler = defineHandler({
  param: v.object({ slug: v.string() }),
  header: v.partial(v.object({ 'x-readme-version': v.string() })),
})

export const putCategoriesSlugHandler = defineHandler({
  param: v.object({ slug: v.string() }),
  header: v.partial(v.object({ 'x-readme-version': v.string() })),
  json: CategorySchema,
})

export const deleteCategoriesSlugHandler = defineHandler({
  param: v.object({ slug: v.string() }),
  header: v.partial(v.object({ 'x-readme-version': v.string() })),
})

export const getCategoriesSlugDocsHandler = defineHandler({
  param: v.object({ slug: v.string() }),
  header: v.partial(v.object({ 'x-readme-version': v.string() })),
})

export const getChangelogsHandler = defineHandler({
  query: v.object({
    perPage: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
  }),
})

export const postChangelogsHandler = defineHandler({ json: ChangelogSchema })

export const getChangelogsSlugHandler = defineHandler({ param: v.object({ slug: v.string() }) })

export const putChangelogsSlugHandler = defineHandler({
  param: v.object({ slug: v.string() }),
  json: ChangelogSchema,
})

export const deleteChangelogsSlugHandler = defineHandler({ param: v.object({ slug: v.string() }) })

export const getCustompagesHandler = defineHandler({
  query: v.object({
    perPage: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
  }),
})

export const postCustompagesHandler = defineHandler({ json: CustomPageSchema })

export const getCustompagesSlugHandler = defineHandler({ param: v.object({ slug: v.string() }) })

export const putCustompagesSlugHandler = defineHandler({
  param: v.object({ slug: v.string() }),
  json: CustomPageSchema,
})

export const deleteCustompagesSlugHandler = defineHandler({ param: v.object({ slug: v.string() }) })

export const getDocsSlugHandler = defineHandler({
  param: v.object({ slug: v.string() }),
  header: v.partial(v.object({ 'x-readme-version': v.string() })),
  response: DocSchemaResponseSchema,
})

export const putDocsSlugHandler = defineHandler({
  param: v.object({ slug: v.string() }),
  header: v.partial(v.object({ 'x-readme-version': v.string() })),
  json: DocSchemaPutSchema,
  response: DocSchemaResponseSchema,
})

export const deleteDocsSlugHandler = defineHandler({
  param: v.object({ slug: v.string() }),
  header: v.partial(v.object({ 'x-readme-version': v.string() })),
})

export const getDocsSlugProductionHandler = defineHandler({
  param: v.object({ slug: v.string() }),
  header: v.partial(v.object({ 'x-readme-version': v.string() })),
  response: DocSchemaResponseSchema,
})

export const postDocsHandler = defineHandler({
  header: v.partial(v.object({ 'x-readme-version': v.string() })),
  json: DocSchemaPostSchema,
  response: DocSchemaResponseSchema,
})

export const postDocsSearchHandler = defineHandler({
  query: v.object({ search: v.string() }),
  header: v.partial(v.object({ 'x-readme-version': v.string() })),
})

export const getHandler = defineHandler({ response: CondensedProjectDataSchema })

export const getSchemaHandler = defineHandler({ response: v.any() })

export const getVersionHandler = defineHandler({})

export const postVersionHandler = defineHandler({ json: VersionSchema })

export const getVersionVersionIdHandler = defineHandler({
  param: v.object({ versionId: v.string() }),
})

export const putVersionVersionIdHandler = defineHandler({
  param: v.object({ versionId: v.string() }),
  json: VersionSchema,
})

export const deleteVersionVersionIdHandler = defineHandler({
  param: v.object({ versionId: v.string() }),
})
