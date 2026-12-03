import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const BaseErrorSchema = z.object({
  error: z
    .string()
    .meta({ description: 'An error code unique to the error received.' })
    .exactOptional(),
  message: z.string().meta({ description: 'The reason why the error occured.' }).exactOptional(),
  suggestion: z
    .string()
    .meta({ description: 'A helpful suggestion for how to alleviate the error.' })
    .exactOptional(),
  docs: z
    .url()
    .meta({
      description:
        'A [ReadMe Metrics](https://readme.com/metrics/) log URL where you can see more information the request that you made. If we have metrics URLs unavailable for your request, this URL will be a URL to our API Reference.',
      examples: ['https://docs.readme.com/logs/6883d0ee-cf79-447a-826f-a48f7d5bdf5f'],
    })
    .exactOptional(),
  help: z
    .string()
    .meta({
      description:
        'Information on where you can receive additional assistance from our wonderful support team.',
      examples: ['If you need help, email support@readme.io'],
    })
    .exactOptional(),
  poem: z
    .array(z.string())
    .meta({
      description: 'A short poem we wrote you about your error.',
      examples: [
        [
          "If you're seeing this error,",
          "Things didn't quite go the way we hoped.",
          'When we tried to process your request,',
          "Maybe trying again it'll work—who knows!",
        ],
      ],
    })
    .exactOptional(),
})

export type BaseError = z.infer<typeof BaseErrorSchema>

export const ApplySchema = z.object({
  name: z.string().min(1).default('Your Name').meta({ description: 'Your full name' }),
  email: z
    .email()
    .default('you@example.com')
    .meta({ description: 'A valid email we can reach you at.' }),
  job: z
    .enum([
      'Front End Engineer',
      'Full Stack Engineer',
      'Head of Product',
      'Head of Solutions Engineering',
      'Product Designer',
    ])
    .default('Front End Engineer')
    .meta({ description: "The job you're looking to apply for (https://readme.com/careers)." }),
  pronouns: z
    .string()
    .meta({ description: 'Learn more at https://lgbtlifecenter.org/pronouns/' })
    .exactOptional(),
  linkedin: z
    .url()
    .meta({ description: 'What have you been up to the past few years?' })
    .exactOptional(),
  github: z
    .url()
    .meta({ description: 'Or Bitbucket, Gitlab or anywhere else your code is hosted!' })
    .exactOptional(),
  coverLetter: z.string().meta({ description: 'What should we know about you?' }).exactOptional(),
  dontReallyApply: z
    .boolean()
    .default(false)
    .meta({ description: 'Want to play with the API but not actually apply? Set this to true.' })
    .exactOptional(),
})

export type Apply = z.infer<typeof ApplySchema>

export const CategorySchema = z.object({
  title: z
    .string()
    .meta({ description: 'A short title for the category. This is what will show in the sidebar.' })
    .exactOptional(),
  type: z
    .enum(['reference', 'guide'])
    .default('guide')
    .meta({
      description:
        'A category can be part of your reference or guide documentation, which is determined by this field.',
    })
    .exactOptional(),
})

export type Category = z.infer<typeof CategorySchema>

export const ChangelogSchema = z.object({
  title: z.string().meta({ description: 'Title of the changelog.' }),
  type: z
    .enum(['', 'added', 'fixed', 'improved', 'deprecated', 'removed'])
    .default('')
    .exactOptional(),
  body: z.string().meta({ description: 'Body content of the changelog.' }),
  hidden: z
    .boolean()
    .default(true)
    .meta({ description: 'Visibility of the changelog.' })
    .exactOptional(),
})

export type Changelog = z.infer<typeof ChangelogSchema>

export const CondensedProjectDataSchema = z.object({
  name: z.string().exactOptional(),
  subdomain: z.string().exactOptional(),
  jwtSecret: z.string().exactOptional(),
  baseUrl: z
    .url()
    .meta({
      description:
        'The base URL for the project. If the project is not running under a custom domain, it will be `https://projectSubdomain.readme.io`, otherwise it can either be or `https://example.com` or, in the case of an enterprise child project `https://example.com/projectSubdomain`.',
    })
    .exactOptional(),
  plan: z.string().exactOptional(),
})

export type CondensedProjectData = z.infer<typeof CondensedProjectDataSchema>

export const CustomPageSchema = z.object({
  title: z.string().meta({ description: 'Title of the custom page.' }),
  body: z
    .string()
    .meta({ description: 'Body formatted in Markdown (displayed by default).' })
    .exactOptional(),
  html: z
    .string()
    .meta({
      description: 'Body formatted in HTML (sanitized, only displayed if `htmlmode` is **true**).',
    })
    .exactOptional(),
  htmlmode: z
    .boolean()
    .default(false)
    .meta({
      description:
        '**true** if `html` should be displayed, **false** if `body` should be displayed.',
    })
    .exactOptional(),
  hidden: z
    .boolean()
    .default(true)
    .meta({ description: 'Visibility of the custom page.' })
    .exactOptional(),
})

export type CustomPage = z.infer<typeof CustomPageSchema>

export const DocSchemaPostSchema = z.xor([z.any(), z.any()])

export type DocSchemaPost = z.infer<typeof DocSchemaPostSchema>

export const DocSchemaPutSchema = z.looseObject({
  title: z.string().meta({ description: 'Title of the page.' }).exactOptional(),
  type: z
    .enum(['basic', 'error', 'link'])
    .meta({
      description:
        'Type of the page. The available types all show up under the /docs/ URL path of your docs project (also known as the "guides" section). Can be "basic" (most common), "error" (page desribing an API error), or "link" (page that redirects to an external link).',
    })
    .exactOptional(),
  body: z
    .string()
    .meta({
      description:
        'Body content of the page, formatted in [ReadMe-flavored Markdown](https://docs.readme.com/rdmd/docs).',
    })
    .exactOptional(),
  category: z
    .string()
    .meta({
      description:
        'Category ID of the page, which you can get through [the **Get all categories** endpoint](https://docs.readme.com/main/reference/getcategories).',
    })
    .exactOptional(),
  hidden: z.boolean().meta({ description: 'Visibility of the page.' }).exactOptional(),
  order: z
    .int()
    .meta({ description: 'The position of the page in your project sidebar.', examples: [999] })
    .exactOptional(),
  parentDoc: z
    .string()
    .meta({ description: "The parent doc's ID, if the page is a subpage." })
    .exactOptional(),
  error: z
    .object({
      code: z
        .string()
        .meta({ description: 'The error code for docs with the "error" type.' })
        .exactOptional(),
    })
    .exactOptional(),
  categorySlug: z
    .string()
    .meta({
      description:
        'The slug of the category this page is associated with. You can get this through [the **Get all categories** endpoint](https://docs.readme.com/main/reference/getcategories). This field is an alternative to the `category` field.',
    })
    .exactOptional(),
  parentDocSlug: z
    .string()
    .meta({
      description:
        'If this page is a subpage, this field will be the slug of the parent document. You can get this through https://docs.readme.com/main/reference/docs#getdoc. This field is an alternative to the `parentDoc` field.',
    })
    .exactOptional(),
})

export type DocSchemaPut = z.infer<typeof DocSchemaPutSchema>

export const DocSchemaResponseSchema = z.looseObject({
  title: z.string().meta({ description: 'Title of the page.' }).exactOptional(),
  type: z
    .enum(['basic', 'error', 'link'])
    .meta({
      description:
        'Type of the page. The available types all show up under the /docs/ URL path of your docs project (also known as the "guides" section). Can be "basic" (most common), "error" (page desribing an API error), or "link" (page that redirects to an external link).',
    })
    .exactOptional(),
  body: z
    .string()
    .meta({
      description:
        'Body content of the page, formatted in [ReadMe-flavored Markdown](https://docs.readme.com/rdmd/docs).',
    })
    .exactOptional(),
  category: z
    .string()
    .meta({
      description:
        'Category ID of the page, which you can get through [the **Get all categories** endpoint](https://docs.readme.com/main/reference/getcategories).',
    })
    .exactOptional(),
  hidden: z.boolean().meta({ description: 'Visibility of the page.' }).exactOptional(),
  order: z
    .int()
    .meta({ description: 'The position of the page in your project sidebar.', examples: [999] })
    .exactOptional(),
  parentDoc: z
    .string()
    .meta({ description: "The parent doc's ID, if the page is a subpage." })
    .exactOptional(),
  error: z
    .object({
      code: z
        .string()
        .meta({ description: 'The error code for docs with the "error" type.' })
        .exactOptional(),
    })
    .exactOptional(),
})

export type DocSchemaResponse = z.infer<typeof DocSchemaResponseSchema>

export const VersionSchema = z.object({
  version: z.string().meta({ description: 'Semantic Version' }),
  codename: z.string().meta({ description: 'Dubbed name of version.' }).exactOptional(),
  from: z.string().meta({ description: 'Semantic Version to use as the base fork.' }),
  is_stable: z
    .boolean()
    .meta({ description: 'Should this be the **main** version?' })
    .exactOptional(),
  is_beta: z.boolean().default(true).exactOptional(),
  is_hidden: z
    .boolean()
    .meta({ description: 'Should this be publically accessible?' })
    .exactOptional(),
  is_deprecated: z
    .boolean()
    .meta({ description: 'Should this be deprecated? Only allowed in PUT operations.' })
    .exactOptional(),
})

export type Version = z.infer<typeof VersionSchema>

export const JobOpeningSchema = z.object({
  slug: z
    .string()
    .meta({
      description: 'A slugified version of the job opening title.',
      examples: ['api-engineer'],
    })
    .exactOptional(),
  title: z
    .string()
    .meta({ description: 'The job opening position.', examples: ['API Engineer'] })
    .exactOptional(),
  description: z
    .string()
    .meta({
      description: 'The description for this open position. This content is formatted as HTML.',
    })
    .exactOptional(),
  pullquote: z
    .string()
    .meta({
      description: 'A short pullquote for the open position.',
      examples: ['Deeply knowledgeable of the web, HTTP, and the API space.'],
    })
    .exactOptional(),
  location: z
    .string()
    .meta({ description: 'Where this position is located at.', examples: ['Remote'] })
    .exactOptional(),
  department: z
    .string()
    .meta({
      description: "The internal organization you'll be working in.",
      examples: ['Engineering'],
    })
    .exactOptional(),
  url: z
    .url()
    .meta({ description: 'The place where you can apply for the position!' })
    .exactOptional(),
})

export type JobOpening = z.infer<typeof JobOpeningSchema>

export const ErrorAPIKEYEMPTYSchema = z.intersection(
  BaseErrorSchema,
  z.object({ error: z.string().default('APIKEY_EMPTY').exactOptional() }),
)

export type ErrorAPIKEYEMPTY = z.infer<typeof ErrorAPIKEYEMPTYSchema>

export const ErrorAPIKEYMISMATCHSchema = z.intersection(
  BaseErrorSchema,
  z.object({ error: z.string().default('APIKEY_MISMATCH').exactOptional() }),
)

export type ErrorAPIKEYMISMATCH = z.infer<typeof ErrorAPIKEYMISMATCHSchema>

export const ErrorAPIKEYNOTFOUNDSchema = z.intersection(
  BaseErrorSchema,
  z.object({ error: z.string().default('APIKEY_NOTFOUND').exactOptional() }),
)

export type ErrorAPIKEYNOTFOUND = z.infer<typeof ErrorAPIKEYNOTFOUNDSchema>

export const ErrorAPPLYINVALIDEMAILSchema = z.intersection(
  BaseErrorSchema,
  z.object({ error: z.string().default('APPLY_INVALID_EMAIL').exactOptional() }),
)

export type ErrorAPPLYINVALIDEMAIL = z.infer<typeof ErrorAPPLYINVALIDEMAILSchema>

export const ErrorAPPLYINVALIDJOBSchema = z.intersection(
  BaseErrorSchema,
  z.object({ error: z.string().default('APPLY_INVALID_JOB').exactOptional() }),
)

export type ErrorAPPLYINVALIDJOB = z.infer<typeof ErrorAPPLYINVALIDJOBSchema>

export const ErrorAPPLYINVALIDNAMESchema = z.intersection(
  BaseErrorSchema,
  z.object({ error: z.string().default('APPLY_INVALID_NAME').exactOptional() }),
)

export type ErrorAPPLYINVALIDNAME = z.infer<typeof ErrorAPPLYINVALIDNAMESchema>

export const ErrorCATEGORYINVALIDSchema = z.intersection(
  BaseErrorSchema,
  z.object({ error: z.string().default('CATEGORY_INVALID').exactOptional() }),
)

export type ErrorCATEGORYINVALID = z.infer<typeof ErrorCATEGORYINVALIDSchema>

export const ErrorCATEGORYNOTFOUNDSchema = z.intersection(
  BaseErrorSchema,
  z.object({ error: z.string().default('CATEGORY_NOTFOUND').exactOptional() }),
)

export type ErrorCATEGORYNOTFOUND = z.infer<typeof ErrorCATEGORYNOTFOUNDSchema>

export const ErrorCHANGELOGINVALIDSchema = z.intersection(
  BaseErrorSchema,
  z.object({ error: z.string().default('CHANGELOG_INVALID').exactOptional() }),
)

export type ErrorCHANGELOGINVALID = z.infer<typeof ErrorCHANGELOGINVALIDSchema>

export const ErrorCHANGELOGNOTFOUNDSchema = z.intersection(
  BaseErrorSchema,
  z.object({ error: z.string().default('CHANGELOG_NOTFOUND').exactOptional() }),
)

export type ErrorCHANGELOGNOTFOUND = z.infer<typeof ErrorCHANGELOGNOTFOUNDSchema>

export const ErrorCUSTOMPAGEINVALIDSchema = z.intersection(
  BaseErrorSchema,
  z.object({ error: z.string().default('CUSTOMPAGE_INVALID').exactOptional() }),
)

export type ErrorCUSTOMPAGEINVALID = z.infer<typeof ErrorCUSTOMPAGEINVALIDSchema>

export const ErrorCUSTOMPAGENOTFOUNDSchema = z.intersection(
  BaseErrorSchema,
  z.object({ error: z.string().default('CUSTOMPAGE_NOTFOUND').exactOptional() }),
)

export type ErrorCUSTOMPAGENOTFOUND = z.infer<typeof ErrorCUSTOMPAGENOTFOUNDSchema>

export const ErrorDOCINVALIDSchema = z.intersection(
  BaseErrorSchema,
  z.object({ error: z.string().default('DOC_INVALID').exactOptional() }),
)

export type ErrorDOCINVALID = z.infer<typeof ErrorDOCINVALIDSchema>

export const ErrorDOCNOTFOUNDSchema = z.intersection(
  BaseErrorSchema,
  z.object({ error: z.string().default('DOC_NOTFOUND').exactOptional() }),
)

export type ErrorDOCNOTFOUND = z.infer<typeof ErrorDOCNOTFOUNDSchema>

export const ErrorENDPOINTNOTFOUNDSchema = z.intersection(
  BaseErrorSchema,
  z.object({ error: z.string().default('ENDPOINT_NOTFOUND').exactOptional() }),
)

export type ErrorENDPOINTNOTFOUND = z.infer<typeof ErrorENDPOINTNOTFOUNDSchema>

export const ErrorINTERNALERRORSchema = z.intersection(
  BaseErrorSchema,
  z.object({ error: z.string().default('INTERNAL_ERROR').exactOptional() }),
)

export type ErrorINTERNALERROR = z.infer<typeof ErrorINTERNALERRORSchema>

export const ErrorPROJECTNEEDSSTAGINGSchema = z.intersection(
  BaseErrorSchema,
  z.object({ error: z.string().default('PROJECT_NEEDSSTAGING').exactOptional() }),
)

export type ErrorPROJECTNEEDSSTAGING = z.infer<typeof ErrorPROJECTNEEDSSTAGINGSchema>

export const ErrorPROJECTNOTFOUNDSchema = z.intersection(
  BaseErrorSchema,
  z.object({ error: z.string().default('PROJECT_NOTFOUND').exactOptional() }),
)

export type ErrorPROJECTNOTFOUND = z.infer<typeof ErrorPROJECTNOTFOUNDSchema>

export const ErrorRATELIMITEDSchema = z.intersection(
  BaseErrorSchema,
  z.object({ error: z.string().default('RATE_LIMITED').exactOptional() }),
)

export type ErrorRATELIMITED = z.infer<typeof ErrorRATELIMITEDSchema>

export const ErrorREGISTRYINVALIDSchema = z.intersection(
  BaseErrorSchema,
  z.object({ error: z.string().default('REGISTRY_INVALID').exactOptional() }),
)

export type ErrorREGISTRYINVALID = z.infer<typeof ErrorREGISTRYINVALIDSchema>

export const ErrorREGISTRYNOTFOUNDSchema = z.intersection(
  BaseErrorSchema,
  z.object({ error: z.string().default('REGISTRY_NOTFOUND').exactOptional() }),
)

export type ErrorREGISTRYNOTFOUND = z.infer<typeof ErrorREGISTRYNOTFOUNDSchema>

export const ErrorSPECFILEEMPTYSchema = z.intersection(
  BaseErrorSchema,
  z.object({ error: z.string().default('SPEC_FILE_EMPTY').exactOptional() }),
)

export type ErrorSPECFILEEMPTY = z.infer<typeof ErrorSPECFILEEMPTYSchema>

export const ErrorSPECIDDUPLICATESchema = z.intersection(
  BaseErrorSchema,
  z.object({ error: z.string().default('SPEC_ID_DUPLICATE').exactOptional() }),
)

export type ErrorSPECIDDUPLICATE = z.infer<typeof ErrorSPECIDDUPLICATESchema>

export const ErrorSPECIDINVALIDSchema = z.intersection(
  BaseErrorSchema,
  z.object({ error: z.string().default('SPEC_ID_INVALID').exactOptional() }),
)

export type ErrorSPECIDINVALID = z.infer<typeof ErrorSPECIDINVALIDSchema>

export const ErrorSPECINVALIDSchema = z.intersection(
  BaseErrorSchema,
  z.object({ error: z.string().default('SPEC_INVALID').exactOptional() }),
)

export type ErrorSPECINVALID = z.infer<typeof ErrorSPECINVALIDSchema>

export const ErrorSPECINVALIDSCHEMASchema = z.intersection(
  BaseErrorSchema,
  z.object({ error: z.string().default('SPEC_INVALID_SCHEMA').exactOptional() }),
)

export type ErrorSPECINVALIDSCHEMA = z.infer<typeof ErrorSPECINVALIDSCHEMASchema>

export const ErrorSPECNOTFOUNDSchema = z.intersection(
  BaseErrorSchema,
  z.object({ error: z.string().default('SPEC_NOTFOUND').exactOptional() }),
)

export type ErrorSPECNOTFOUND = z.infer<typeof ErrorSPECNOTFOUNDSchema>

export const ErrorSPECTIMEOUTSchema = z.intersection(
  BaseErrorSchema,
  z.object({ error: z.string().default('SPEC_TIMEOUT').exactOptional() }),
)

export type ErrorSPECTIMEOUT = z.infer<typeof ErrorSPECTIMEOUTSchema>

export const ErrorSPECVERSIONNOTFOUNDSchema = z.intersection(
  BaseErrorSchema,
  z.object({ error: z.string().default('SPEC_VERSION_NOTFOUND').exactOptional() }),
)

export type ErrorSPECVERSIONNOTFOUND = z.infer<typeof ErrorSPECVERSIONNOTFOUNDSchema>

export const ErrorUNEXPECTEDERRORSchema = z.intersection(
  BaseErrorSchema,
  z.object({ error: z.string().default('UNEXPECTED_ERROR').exactOptional() }),
)

export type ErrorUNEXPECTEDERROR = z.infer<typeof ErrorUNEXPECTEDERRORSchema>

export const ErrorVERSIONCANTDEMOTESTABLESchema = z.intersection(
  BaseErrorSchema,
  z.object({ error: z.string().default('VERSION_CANT_DEMOTE_STABLE').exactOptional() }),
)

export type ErrorVERSIONCANTDEMOTESTABLE = z.infer<typeof ErrorVERSIONCANTDEMOTESTABLESchema>

export const ErrorVERSIONCANTREMOVESTABLESchema = z.intersection(
  BaseErrorSchema,
  z.object({ error: z.string().default('VERSION_CANT_REMOVE_STABLE').exactOptional() }),
)

export type ErrorVERSIONCANTREMOVESTABLE = z.infer<typeof ErrorVERSIONCANTREMOVESTABLESchema>

export const ErrorVERSIONDUPLICATESchema = z.intersection(
  BaseErrorSchema,
  z.object({ error: z.string().default('VERSION_DUPLICATE').exactOptional() }),
)

export type ErrorVERSIONDUPLICATE = z.infer<typeof ErrorVERSIONDUPLICATESchema>

export const ErrorVERSIONEMPTYSchema = z.intersection(
  BaseErrorSchema,
  z.object({ error: z.string().default('VERSION_EMPTY').exactOptional() }),
)

export type ErrorVERSIONEMPTY = z.infer<typeof ErrorVERSIONEMPTYSchema>

export const ErrorVERSIONFORKEMPTYSchema = z.intersection(
  BaseErrorSchema,
  z.object({ error: z.string().default('VERSION_FORK_EMPTY').exactOptional() }),
)

export type ErrorVERSIONFORKEMPTY = z.infer<typeof ErrorVERSIONFORKEMPTYSchema>

export const ErrorVERSIONFORKNOTFOUNDSchema = z.intersection(
  BaseErrorSchema,
  z.object({ error: z.string().default('VERSION_FORK_NOTFOUND').exactOptional() }),
)

export type ErrorVERSIONFORKNOTFOUND = z.infer<typeof ErrorVERSIONFORKNOTFOUNDSchema>

export const ErrorVERSIONINVALIDSchema = z.intersection(
  BaseErrorSchema,
  z.object({ error: z.string().default('VERSION_INVALID').exactOptional() }),
)

export type ErrorVERSIONINVALID = z.infer<typeof ErrorVERSIONINVALIDSchema>

export const ErrorVERSIONNOTFOUNDSchema = z.intersection(
  BaseErrorSchema,
  z.object({ error: z.string().default('VERSION_NOTFOUND').exactOptional() }),
)

export type ErrorVERSIONNOTFOUND = z.infer<typeof ErrorVERSIONNOTFOUNDSchema>

export const SlugParamsSchema = z.string()
export const PageParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(1),
  )
  .default(1)
export const PerPageParamsSchema = z
  .preprocess(
    (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
    z.number().int().min(1).max(100),
  )
  .default(10)
export const XReadmeVersionParamsSchema = z.string()
export const VersionIdParamsSchema = z.string()

export const LinkHeaderSchema = z.string()
export const XTotalCountHeaderSchema = z.string()

export const ApiKeySecurityScheme = { type: 'http', scheme: 'basic' }

export const AuthForbiddenResponse = {
  description: 'Unauthorized',
  content: { 'application/json': { schema: z.xor([ErrorAPIKEYMISMATCHSchema]) } },
}
export const AuthUnauthorizedResponse = {
  description: 'Unauthorized',
  content: {
    'application/json': { schema: z.xor([ErrorAPIKEYEMPTYSchema, ErrorAPIKEYNOTFOUNDSchema]) },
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
  param: z.object({ uuid: z.string() }),
  response: z.object({}),
})

export const getApiSpecificationHandler = defineHandler({
  query: z.object({
    perPage: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(10)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
  }),
  header: z.object({ 'x-readme-version': z.string().exactOptional() }),
})

export const postApiSpecificationHandler = defineHandler({
  header: z.object({ 'x-readme-version': z.string().exactOptional() }),
  form: z.object({
    spec: z
      .file()
      .meta({ description: 'OpenAPI/Swagger file. We accept JSON or YAML.' })
      .exactOptional(),
  }),
})

export const putApiSpecificationIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  form: z.object({
    spec: z
      .file()
      .meta({ description: 'OpenAPI/Swagger file. We accept JSON or YAML.' })
      .exactOptional(),
  }),
})

export const deleteApiSpecificationIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
})

export const getApplyHandler = defineHandler({ response: z.array(JobOpeningSchema) })

export const postApplyHandler = defineHandler({ json: ApplySchema })

export const getCategoriesHandler = defineHandler({
  query: z.object({
    perPage: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(10)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
  }),
  header: z.object({ 'x-readme-version': z.string().exactOptional() }),
})

export const postCategoriesHandler = defineHandler({
  header: z.object({ 'x-readme-version': z.string().exactOptional() }),
  json: z.intersection(CategorySchema, z.any()),
})

export const getCategoriesSlugHandler = defineHandler({
  param: z.object({ slug: z.string() }),
  header: z.object({ 'x-readme-version': z.string().exactOptional() }),
})

export const putCategoriesSlugHandler = defineHandler({
  param: z.object({ slug: z.string() }),
  header: z.object({ 'x-readme-version': z.string().exactOptional() }),
  json: CategorySchema,
})

export const deleteCategoriesSlugHandler = defineHandler({
  param: z.object({ slug: z.string() }),
  header: z.object({ 'x-readme-version': z.string().exactOptional() }),
})

export const getCategoriesSlugDocsHandler = defineHandler({
  param: z.object({ slug: z.string() }),
  header: z.object({ 'x-readme-version': z.string().exactOptional() }),
})

export const getChangelogsHandler = defineHandler({
  query: z.object({
    perPage: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(10)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
  }),
})

export const postChangelogsHandler = defineHandler({ json: ChangelogSchema })

export const getChangelogsSlugHandler = defineHandler({ param: z.object({ slug: z.string() }) })

export const putChangelogsSlugHandler = defineHandler({
  param: z.object({ slug: z.string() }),
  json: ChangelogSchema,
})

export const deleteChangelogsSlugHandler = defineHandler({ param: z.object({ slug: z.string() }) })

export const getCustompagesHandler = defineHandler({
  query: z.object({
    perPage: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1).max(100),
      )
      .default(10)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().min(1),
      )
      .default(1)
      .exactOptional(),
  }),
})

export const postCustompagesHandler = defineHandler({ json: CustomPageSchema })

export const getCustompagesSlugHandler = defineHandler({ param: z.object({ slug: z.string() }) })

export const putCustompagesSlugHandler = defineHandler({
  param: z.object({ slug: z.string() }),
  json: CustomPageSchema,
})

export const deleteCustompagesSlugHandler = defineHandler({ param: z.object({ slug: z.string() }) })

export const getDocsSlugHandler = defineHandler({
  param: z.object({ slug: z.string() }),
  header: z.object({ 'x-readme-version': z.string().exactOptional() }),
  response: DocSchemaResponseSchema,
})

export const putDocsSlugHandler = defineHandler({
  param: z.object({ slug: z.string() }),
  header: z.object({ 'x-readme-version': z.string().exactOptional() }),
  json: DocSchemaPutSchema,
  response: DocSchemaResponseSchema,
})

export const deleteDocsSlugHandler = defineHandler({
  param: z.object({ slug: z.string() }),
  header: z.object({ 'x-readme-version': z.string().exactOptional() }),
})

export const getDocsSlugProductionHandler = defineHandler({
  param: z.object({ slug: z.string() }),
  header: z.object({ 'x-readme-version': z.string().exactOptional() }),
  response: DocSchemaResponseSchema,
})

export const postDocsHandler = defineHandler({
  header: z.object({ 'x-readme-version': z.string().exactOptional() }),
  json: DocSchemaPostSchema,
  response: DocSchemaResponseSchema,
})

export const postDocsSearchHandler = defineHandler({
  query: z.object({ search: z.string() }),
  header: z.object({ 'x-readme-version': z.string().exactOptional() }),
})

export const getHandler = defineHandler({ response: CondensedProjectDataSchema })

export const getSchemaHandler = defineHandler({ response: z.any() })

export const getVersionHandler = defineHandler({})

export const postVersionHandler = defineHandler({ json: VersionSchema })

export const getVersionVersionIdHandler = defineHandler({
  param: z.object({ versionId: z.string() }),
})

export const putVersionVersionIdHandler = defineHandler({
  param: z.object({ versionId: z.string() }),
  json: VersionSchema,
})

export const deleteVersionVersionIdHandler = defineHandler({
  param: z.object({ versionId: z.string() }),
})
