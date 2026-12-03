import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const BaseErrorSchema = z
  .object({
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
  .meta({ ref: 'baseError' })

export type BaseError = z.infer<typeof BaseErrorSchema>

export const ApplySchema = z
  .object({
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
  .meta({ ref: 'apply' })

export type Apply = z.infer<typeof ApplySchema>

export const CategorySchema = z
  .object({
    title: z
      .string()
      .meta({
        description: 'A short title for the category. This is what will show in the sidebar.',
      })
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
  .meta({ ref: 'category' })

export type Category = z.infer<typeof CategorySchema>

export const ChangelogSchema = z
  .object({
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
  .meta({ ref: 'changelog' })

export type Changelog = z.infer<typeof ChangelogSchema>

export const CondensedProjectDataSchema = z
  .object({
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
  .meta({ ref: 'condensedProjectData' })

export type CondensedProjectData = z.infer<typeof CondensedProjectDataSchema>

export const CustomPageSchema = z
  .object({
    title: z.string().meta({ description: 'Title of the custom page.' }),
    body: z
      .string()
      .meta({ description: 'Body formatted in Markdown (displayed by default).' })
      .exactOptional(),
    html: z
      .string()
      .meta({
        description:
          'Body formatted in HTML (sanitized, only displayed if `htmlmode` is **true**).',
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
  .meta({ ref: 'customPage' })

export type CustomPage = z.infer<typeof CustomPageSchema>

export const DocSchemaPostSchema = z.xor([z.any(), z.any()]).meta({ ref: 'docSchemaPost' })

export type DocSchemaPost = z.infer<typeof DocSchemaPostSchema>

export const DocSchemaPutSchema = z
  .looseObject({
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
  .meta({ ref: 'docSchemaPut' })

export type DocSchemaPut = z.infer<typeof DocSchemaPutSchema>

export const DocSchemaResponseSchema = z
  .looseObject({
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
  .meta({ ref: 'docSchemaResponse' })

export type DocSchemaResponse = z.infer<typeof DocSchemaResponseSchema>

export const VersionSchema = z
  .object({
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
  .meta({ ref: 'version' })

export type Version = z.infer<typeof VersionSchema>

export const JobOpeningSchema = z
  .object({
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
  .meta({ ref: 'jobOpening' })

export type JobOpening = z.infer<typeof JobOpeningSchema>

export const ErrorAPIKEYEMPTYSchema = z
  .intersection(
    BaseErrorSchema,
    z.object({ error: z.string().default('APIKEY_EMPTY').exactOptional() }),
  )
  .meta({ ref: 'error_APIKEY_EMPTY' })

export type ErrorAPIKEYEMPTY = z.infer<typeof ErrorAPIKEYEMPTYSchema>

export const ErrorAPIKEYMISMATCHSchema = z
  .intersection(
    BaseErrorSchema,
    z.object({ error: z.string().default('APIKEY_MISMATCH').exactOptional() }),
  )
  .meta({ ref: 'error_APIKEY_MISMATCH' })

export type ErrorAPIKEYMISMATCH = z.infer<typeof ErrorAPIKEYMISMATCHSchema>

export const ErrorAPIKEYNOTFOUNDSchema = z
  .intersection(
    BaseErrorSchema,
    z.object({ error: z.string().default('APIKEY_NOTFOUND').exactOptional() }),
  )
  .meta({ ref: 'error_APIKEY_NOTFOUND' })

export type ErrorAPIKEYNOTFOUND = z.infer<typeof ErrorAPIKEYNOTFOUNDSchema>

export const ErrorAPPLYINVALIDEMAILSchema = z
  .intersection(
    BaseErrorSchema,
    z.object({ error: z.string().default('APPLY_INVALID_EMAIL').exactOptional() }),
  )
  .meta({ ref: 'error_APPLY_INVALID_EMAIL' })

export type ErrorAPPLYINVALIDEMAIL = z.infer<typeof ErrorAPPLYINVALIDEMAILSchema>

export const ErrorAPPLYINVALIDJOBSchema = z
  .intersection(
    BaseErrorSchema,
    z.object({ error: z.string().default('APPLY_INVALID_JOB').exactOptional() }),
  )
  .meta({ ref: 'error_APPLY_INVALID_JOB' })

export type ErrorAPPLYINVALIDJOB = z.infer<typeof ErrorAPPLYINVALIDJOBSchema>

export const ErrorAPPLYINVALIDNAMESchema = z
  .intersection(
    BaseErrorSchema,
    z.object({ error: z.string().default('APPLY_INVALID_NAME').exactOptional() }),
  )
  .meta({ ref: 'error_APPLY_INVALID_NAME' })

export type ErrorAPPLYINVALIDNAME = z.infer<typeof ErrorAPPLYINVALIDNAMESchema>

export const ErrorCATEGORYINVALIDSchema = z
  .intersection(
    BaseErrorSchema,
    z.object({ error: z.string().default('CATEGORY_INVALID').exactOptional() }),
  )
  .meta({ ref: 'error_CATEGORY_INVALID' })

export type ErrorCATEGORYINVALID = z.infer<typeof ErrorCATEGORYINVALIDSchema>

export const ErrorCATEGORYNOTFOUNDSchema = z
  .intersection(
    BaseErrorSchema,
    z.object({ error: z.string().default('CATEGORY_NOTFOUND').exactOptional() }),
  )
  .meta({ ref: 'error_CATEGORY_NOTFOUND' })

export type ErrorCATEGORYNOTFOUND = z.infer<typeof ErrorCATEGORYNOTFOUNDSchema>

export const ErrorCHANGELOGINVALIDSchema = z
  .intersection(
    BaseErrorSchema,
    z.object({ error: z.string().default('CHANGELOG_INVALID').exactOptional() }),
  )
  .meta({ ref: 'error_CHANGELOG_INVALID' })

export type ErrorCHANGELOGINVALID = z.infer<typeof ErrorCHANGELOGINVALIDSchema>

export const ErrorCHANGELOGNOTFOUNDSchema = z
  .intersection(
    BaseErrorSchema,
    z.object({ error: z.string().default('CHANGELOG_NOTFOUND').exactOptional() }),
  )
  .meta({ ref: 'error_CHANGELOG_NOTFOUND' })

export type ErrorCHANGELOGNOTFOUND = z.infer<typeof ErrorCHANGELOGNOTFOUNDSchema>

export const ErrorCUSTOMPAGEINVALIDSchema = z
  .intersection(
    BaseErrorSchema,
    z.object({ error: z.string().default('CUSTOMPAGE_INVALID').exactOptional() }),
  )
  .meta({ ref: 'error_CUSTOMPAGE_INVALID' })

export type ErrorCUSTOMPAGEINVALID = z.infer<typeof ErrorCUSTOMPAGEINVALIDSchema>

export const ErrorCUSTOMPAGENOTFOUNDSchema = z
  .intersection(
    BaseErrorSchema,
    z.object({ error: z.string().default('CUSTOMPAGE_NOTFOUND').exactOptional() }),
  )
  .meta({ ref: 'error_CUSTOMPAGE_NOTFOUND' })

export type ErrorCUSTOMPAGENOTFOUND = z.infer<typeof ErrorCUSTOMPAGENOTFOUNDSchema>

export const ErrorDOCINVALIDSchema = z
  .intersection(
    BaseErrorSchema,
    z.object({ error: z.string().default('DOC_INVALID').exactOptional() }),
  )
  .meta({ ref: 'error_DOC_INVALID' })

export type ErrorDOCINVALID = z.infer<typeof ErrorDOCINVALIDSchema>

export const ErrorDOCNOTFOUNDSchema = z
  .intersection(
    BaseErrorSchema,
    z.object({ error: z.string().default('DOC_NOTFOUND').exactOptional() }),
  )
  .meta({ ref: 'error_DOC_NOTFOUND' })

export type ErrorDOCNOTFOUND = z.infer<typeof ErrorDOCNOTFOUNDSchema>

export const ErrorENDPOINTNOTFOUNDSchema = z
  .intersection(
    BaseErrorSchema,
    z.object({ error: z.string().default('ENDPOINT_NOTFOUND').exactOptional() }),
  )
  .meta({ ref: 'error_ENDPOINT_NOTFOUND' })

export type ErrorENDPOINTNOTFOUND = z.infer<typeof ErrorENDPOINTNOTFOUNDSchema>

export const ErrorINTERNALERRORSchema = z
  .intersection(
    BaseErrorSchema,
    z.object({ error: z.string().default('INTERNAL_ERROR').exactOptional() }),
  )
  .meta({ ref: 'error_INTERNAL_ERROR' })

export type ErrorINTERNALERROR = z.infer<typeof ErrorINTERNALERRORSchema>

export const ErrorPROJECTNEEDSSTAGINGSchema = z
  .intersection(
    BaseErrorSchema,
    z.object({ error: z.string().default('PROJECT_NEEDSSTAGING').exactOptional() }),
  )
  .meta({ ref: 'error_PROJECT_NEEDSSTAGING' })

export type ErrorPROJECTNEEDSSTAGING = z.infer<typeof ErrorPROJECTNEEDSSTAGINGSchema>

export const ErrorPROJECTNOTFOUNDSchema = z
  .intersection(
    BaseErrorSchema,
    z.object({ error: z.string().default('PROJECT_NOTFOUND').exactOptional() }),
  )
  .meta({ ref: 'error_PROJECT_NOTFOUND' })

export type ErrorPROJECTNOTFOUND = z.infer<typeof ErrorPROJECTNOTFOUNDSchema>

export const ErrorRATELIMITEDSchema = z
  .intersection(
    BaseErrorSchema,
    z.object({ error: z.string().default('RATE_LIMITED').exactOptional() }),
  )
  .meta({ ref: 'error_RATE_LIMITED' })

export type ErrorRATELIMITED = z.infer<typeof ErrorRATELIMITEDSchema>

export const ErrorREGISTRYINVALIDSchema = z
  .intersection(
    BaseErrorSchema,
    z.object({ error: z.string().default('REGISTRY_INVALID').exactOptional() }),
  )
  .meta({ ref: 'error_REGISTRY_INVALID' })

export type ErrorREGISTRYINVALID = z.infer<typeof ErrorREGISTRYINVALIDSchema>

export const ErrorREGISTRYNOTFOUNDSchema = z
  .intersection(
    BaseErrorSchema,
    z.object({ error: z.string().default('REGISTRY_NOTFOUND').exactOptional() }),
  )
  .meta({ ref: 'error_REGISTRY_NOTFOUND' })

export type ErrorREGISTRYNOTFOUND = z.infer<typeof ErrorREGISTRYNOTFOUNDSchema>

export const ErrorSPECFILEEMPTYSchema = z
  .intersection(
    BaseErrorSchema,
    z.object({ error: z.string().default('SPEC_FILE_EMPTY').exactOptional() }),
  )
  .meta({ ref: 'error_SPEC_FILE_EMPTY' })

export type ErrorSPECFILEEMPTY = z.infer<typeof ErrorSPECFILEEMPTYSchema>

export const ErrorSPECIDDUPLICATESchema = z
  .intersection(
    BaseErrorSchema,
    z.object({ error: z.string().default('SPEC_ID_DUPLICATE').exactOptional() }),
  )
  .meta({ ref: 'error_SPEC_ID_DUPLICATE' })

export type ErrorSPECIDDUPLICATE = z.infer<typeof ErrorSPECIDDUPLICATESchema>

export const ErrorSPECIDINVALIDSchema = z
  .intersection(
    BaseErrorSchema,
    z.object({ error: z.string().default('SPEC_ID_INVALID').exactOptional() }),
  )
  .meta({ ref: 'error_SPEC_ID_INVALID' })

export type ErrorSPECIDINVALID = z.infer<typeof ErrorSPECIDINVALIDSchema>

export const ErrorSPECINVALIDSchema = z
  .intersection(
    BaseErrorSchema,
    z.object({ error: z.string().default('SPEC_INVALID').exactOptional() }),
  )
  .meta({ ref: 'error_SPEC_INVALID' })

export type ErrorSPECINVALID = z.infer<typeof ErrorSPECINVALIDSchema>

export const ErrorSPECINVALIDSCHEMASchema = z
  .intersection(
    BaseErrorSchema,
    z.object({ error: z.string().default('SPEC_INVALID_SCHEMA').exactOptional() }),
  )
  .meta({ ref: 'error_SPEC_INVALID_SCHEMA' })

export type ErrorSPECINVALIDSCHEMA = z.infer<typeof ErrorSPECINVALIDSCHEMASchema>

export const ErrorSPECNOTFOUNDSchema = z
  .intersection(
    BaseErrorSchema,
    z.object({ error: z.string().default('SPEC_NOTFOUND').exactOptional() }),
  )
  .meta({ ref: 'error_SPEC_NOTFOUND' })

export type ErrorSPECNOTFOUND = z.infer<typeof ErrorSPECNOTFOUNDSchema>

export const ErrorSPECTIMEOUTSchema = z
  .intersection(
    BaseErrorSchema,
    z.object({ error: z.string().default('SPEC_TIMEOUT').exactOptional() }),
  )
  .meta({ ref: 'error_SPEC_TIMEOUT' })

export type ErrorSPECTIMEOUT = z.infer<typeof ErrorSPECTIMEOUTSchema>

export const ErrorSPECVERSIONNOTFOUNDSchema = z
  .intersection(
    BaseErrorSchema,
    z.object({ error: z.string().default('SPEC_VERSION_NOTFOUND').exactOptional() }),
  )
  .meta({ ref: 'error_SPEC_VERSION_NOTFOUND' })

export type ErrorSPECVERSIONNOTFOUND = z.infer<typeof ErrorSPECVERSIONNOTFOUNDSchema>

export const ErrorUNEXPECTEDERRORSchema = z
  .intersection(
    BaseErrorSchema,
    z.object({ error: z.string().default('UNEXPECTED_ERROR').exactOptional() }),
  )
  .meta({ ref: 'error_UNEXPECTED_ERROR' })

export type ErrorUNEXPECTEDERROR = z.infer<typeof ErrorUNEXPECTEDERRORSchema>

export const ErrorVERSIONCANTDEMOTESTABLESchema = z
  .intersection(
    BaseErrorSchema,
    z.object({ error: z.string().default('VERSION_CANT_DEMOTE_STABLE').exactOptional() }),
  )
  .meta({ ref: 'error_VERSION_CANT_DEMOTE_STABLE' })

export type ErrorVERSIONCANTDEMOTESTABLE = z.infer<typeof ErrorVERSIONCANTDEMOTESTABLESchema>

export const ErrorVERSIONCANTREMOVESTABLESchema = z
  .intersection(
    BaseErrorSchema,
    z.object({ error: z.string().default('VERSION_CANT_REMOVE_STABLE').exactOptional() }),
  )
  .meta({ ref: 'error_VERSION_CANT_REMOVE_STABLE' })

export type ErrorVERSIONCANTREMOVESTABLE = z.infer<typeof ErrorVERSIONCANTREMOVESTABLESchema>

export const ErrorVERSIONDUPLICATESchema = z
  .intersection(
    BaseErrorSchema,
    z.object({ error: z.string().default('VERSION_DUPLICATE').exactOptional() }),
  )
  .meta({ ref: 'error_VERSION_DUPLICATE' })

export type ErrorVERSIONDUPLICATE = z.infer<typeof ErrorVERSIONDUPLICATESchema>

export const ErrorVERSIONEMPTYSchema = z
  .intersection(
    BaseErrorSchema,
    z.object({ error: z.string().default('VERSION_EMPTY').exactOptional() }),
  )
  .meta({ ref: 'error_VERSION_EMPTY' })

export type ErrorVERSIONEMPTY = z.infer<typeof ErrorVERSIONEMPTYSchema>

export const ErrorVERSIONFORKEMPTYSchema = z
  .intersection(
    BaseErrorSchema,
    z.object({ error: z.string().default('VERSION_FORK_EMPTY').exactOptional() }),
  )
  .meta({ ref: 'error_VERSION_FORK_EMPTY' })

export type ErrorVERSIONFORKEMPTY = z.infer<typeof ErrorVERSIONFORKEMPTYSchema>

export const ErrorVERSIONFORKNOTFOUNDSchema = z
  .intersection(
    BaseErrorSchema,
    z.object({ error: z.string().default('VERSION_FORK_NOTFOUND').exactOptional() }),
  )
  .meta({ ref: 'error_VERSION_FORK_NOTFOUND' })

export type ErrorVERSIONFORKNOTFOUND = z.infer<typeof ErrorVERSIONFORKNOTFOUNDSchema>

export const ErrorVERSIONINVALIDSchema = z
  .intersection(
    BaseErrorSchema,
    z.object({ error: z.string().default('VERSION_INVALID').exactOptional() }),
  )
  .meta({ ref: 'error_VERSION_INVALID' })

export type ErrorVERSIONINVALID = z.infer<typeof ErrorVERSIONINVALIDSchema>

export const ErrorVERSIONNOTFOUNDSchema = z
  .intersection(
    BaseErrorSchema,
    z.object({ error: z.string().default('VERSION_NOTFOUND').exactOptional() }),
  )
  .meta({ ref: 'error_VERSION_NOTFOUND' })

export type ErrorVERSIONNOTFOUND = z.infer<typeof ErrorVERSIONNOTFOUNDSchema>

export const SlugParamsSchema = resolver(z.string())
export const PageParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1),
    )
    .default(1),
)
export const PerPageParamsSchema = resolver(
  z
    .preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int().min(1).max(100),
    )
    .default(10),
)
export const XReadmeVersionParamsSchema = resolver(z.string())
export const VersionIdParamsSchema = resolver(z.string())

export const LinkHeaderSchema = resolver(z.string())
export const XTotalCountHeaderSchema = resolver(z.string())

export const ApiKeySecurityScheme = { type: 'http', scheme: 'basic' }

export const AuthForbiddenResponse = {
  description: 'Unauthorized',
  content: { 'application/json': { schema: resolver(z.xor([ErrorAPIKEYMISMATCHSchema])) } },
}
export const AuthUnauthorizedResponse = {
  description: 'Unauthorized',
  content: {
    'application/json': {
      schema: resolver(z.xor([ErrorAPIKEYEMPTYSchema, ErrorAPIKEYNOTFOUNDSchema])),
    },
  },
}
export const ErrorAPIKEYEMPTYResponse = {
  description: 'An API key was not supplied.',
  content: { 'application/json': { schema: resolver(ErrorAPIKEYEMPTYSchema) } },
}
export const ErrorAPIKEYMISMATCHResponse = {
  description: "The API key doesn't match the project.",
  content: { 'application/json': { schema: resolver(ErrorAPIKEYMISMATCHSchema) } },
}
export const ErrorAPIKEYNOTFOUNDResponse = {
  description: "The API key couldn't be located.",
  content: { 'application/json': { schema: resolver(ErrorAPIKEYNOTFOUNDSchema) } },
}
export const ErrorAPPLYINVALIDEMAILResponse = {
  description: 'You need to provide a valid email.',
  content: { 'application/json': { schema: resolver(ErrorAPPLYINVALIDEMAILSchema) } },
}
export const ErrorAPPLYINVALIDJOBResponse = {
  description: 'You need to provide a job.',
  content: { 'application/json': { schema: resolver(ErrorAPPLYINVALIDJOBSchema) } },
}
export const ErrorAPPLYINVALIDNAMEResponse = {
  description: 'You need to provide a name.',
  content: { 'application/json': { schema: resolver(ErrorAPPLYINVALIDNAMESchema) } },
}
export const ErrorCATEGORYINVALIDResponse = {
  description: "The category couldn't be saved.",
  content: { 'application/json': { schema: resolver(ErrorCATEGORYINVALIDSchema) } },
}
export const ErrorCATEGORYNOTFOUNDResponse = {
  description: "The category couldn't be found.",
  content: { 'application/json': { schema: resolver(ErrorCATEGORYNOTFOUNDSchema) } },
}
export const ErrorCHANGELOGINVALIDResponse = {
  description: "The changelog couldn't be saved.",
  content: { 'application/json': { schema: resolver(ErrorCHANGELOGINVALIDSchema) } },
}
export const ErrorCHANGELOGNOTFOUNDResponse = {
  description: "The changelog couldn't be found.",
  content: { 'application/json': { schema: resolver(ErrorCHANGELOGNOTFOUNDSchema) } },
}
export const ErrorCUSTOMPAGEINVALIDResponse = {
  description: "The page couldn't be saved.",
  content: { 'application/json': { schema: resolver(ErrorCUSTOMPAGEINVALIDSchema) } },
}
export const ErrorCUSTOMPAGENOTFOUNDResponse = {
  description: "The custom page couldn't be found.",
  content: { 'application/json': { schema: resolver(ErrorCUSTOMPAGENOTFOUNDSchema) } },
}
export const ErrorDOCINVALIDResponse = {
  description: "The doc couldn't be saved.",
  content: { 'application/json': { schema: resolver(ErrorDOCINVALIDSchema) } },
}
export const ErrorDOCNOTFOUNDResponse = {
  description: "The doc couldn't be found.",
  content: { 'application/json': { schema: resolver(ErrorDOCNOTFOUNDSchema) } },
}
export const ErrorENDPOINTNOTFOUNDResponse = {
  description: "The endpoint doesn't exist.",
  content: { 'application/json': { schema: resolver(ErrorENDPOINTNOTFOUNDSchema) } },
}
export const ErrorINTERNALERRORResponse = {
  description: 'An unknown error has occurred.',
  content: { 'application/json': { schema: resolver(ErrorINTERNALERRORSchema) } },
}
export const ErrorPROJECTNEEDSSTAGINGResponse = {
  description: 'The project does not have staging enabled.',
  content: { 'application/json': { schema: resolver(ErrorPROJECTNEEDSSTAGINGSchema) } },
}
export const ErrorPROJECTNOTFOUNDResponse = {
  description: "The project couldn't be found.",
  content: { 'application/json': { schema: resolver(ErrorPROJECTNOTFOUNDSchema) } },
}
export const ErrorRATELIMITEDResponse = {
  description: 'The request has been rate limited.',
  content: { 'application/json': { schema: resolver(ErrorRATELIMITEDSchema) } },
}
export const ErrorREGISTRYINVALIDResponse = {
  description: "The registry entry couldn't be found.",
  content: { 'application/json': { schema: resolver(ErrorREGISTRYINVALIDSchema) } },
}
export const ErrorREGISTRYNOTFOUNDResponse = {
  description: "The registry entry couldn't be found.",
  content: { 'application/json': { schema: resolver(ErrorREGISTRYNOTFOUNDSchema) } },
}
export const ErrorSPECFILEEMPTYResponse = {
  description: "A spec file wasn't included.",
  content: { 'application/json': { schema: resolver(ErrorSPECFILEEMPTYSchema) } },
}
export const ErrorSPECIDDUPLICATEResponse = {
  description: 'The spec ID already tied to another version.',
  content: { 'application/json': { schema: resolver(ErrorSPECIDDUPLICATESchema) } },
}
export const ErrorSPECIDINVALIDResponse = {
  description: "The spec ID isn't valid.",
  content: { 'application/json': { schema: resolver(ErrorSPECIDINVALIDSchema) } },
}
export const ErrorSPECINVALIDResponse = {
  description: "The uploaded spec isn't valid JSON or YAML.",
  content: { 'application/json': { schema: resolver(ErrorSPECINVALIDSchema) } },
}
export const ErrorSPECINVALIDSCHEMAResponse = {
  description: 'The uploaded spec has OpenAPI validation errors.',
  content: { 'application/json': { schema: resolver(ErrorSPECINVALIDSCHEMASchema) } },
}
export const ErrorSPECNOTFOUNDResponse = {
  description: "The spec couldn't be found.",
  content: { 'application/json': { schema: resolver(ErrorSPECNOTFOUNDSchema) } },
}
export const ErrorSPECTIMEOUTResponse = {
  description: 'The spec upload timed out.',
  content: { 'application/json': { schema: resolver(ErrorSPECTIMEOUTSchema) } },
}
export const ErrorSPECVERSIONNOTFOUNDResponse = {
  description: "The spec version couldn't be found.",
  content: { 'application/json': { schema: resolver(ErrorSPECVERSIONNOTFOUNDSchema) } },
}
export const ErrorUNEXPECTEDERRORResponse = {
  description: 'An unknown error has occurred.',
  content: { 'application/json': { schema: resolver(ErrorUNEXPECTEDERRORSchema) } },
}
export const ErrorVERSIONCANTDEMOTESTABLEResponse = {
  description: "A stable version can't be demoted.",
  content: { 'application/json': { schema: resolver(ErrorVERSIONCANTDEMOTESTABLESchema) } },
}
export const ErrorVERSIONCANTREMOVESTABLEResponse = {
  description: "A stable version can't be removed.",
  content: { 'application/json': { schema: resolver(ErrorVERSIONCANTREMOVESTABLESchema) } },
}
export const ErrorVERSIONDUPLICATEResponse = {
  description: 'The version already exists.',
  content: { 'application/json': { schema: resolver(ErrorVERSIONDUPLICATESchema) } },
}
export const ErrorVERSIONEMPTYResponse = {
  description: 'No version was supplied.',
  content: { 'application/json': { schema: resolver(ErrorVERSIONEMPTYSchema) } },
}
export const ErrorVERSIONFORKEMPTYResponse = {
  description: 'New versions need to be forked from an existing version.',
  content: { 'application/json': { schema: resolver(ErrorVERSIONFORKEMPTYSchema) } },
}
export const ErrorVERSIONFORKNOTFOUNDResponse = {
  description: "The version couldn't be found.",
  content: { 'application/json': { schema: resolver(ErrorVERSIONFORKNOTFOUNDSchema) } },
}
export const ErrorVERSIONINVALIDResponse = {
  description: 'The version is invalid.',
  content: { 'application/json': { schema: resolver(ErrorVERSIONINVALIDSchema) } },
}
export const ErrorVERSIONNOTFOUNDResponse = {
  description: "The version couldn't be found.",
  content: { 'application/json': { schema: resolver(ErrorVERSIONNOTFOUNDSchema) } },
}
