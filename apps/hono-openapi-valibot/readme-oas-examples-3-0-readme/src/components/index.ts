import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const BaseErrorSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'baseError' }),
)

export type BaseError = v.InferOutput<typeof BaseErrorSchema>

export const ApplySchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'apply' }),
)

export type Apply = v.InferOutput<typeof ApplySchema>

export const CategorySchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'category' }),
)

export type Category = v.InferOutput<typeof CategorySchema>

export const ChangelogSchema = v.pipe(
  v.object({
    title: v.pipe(v.string(), v.description('Title of the changelog.')),
    type: v.optional(v.picklist(['', 'added', 'fixed', 'improved', 'deprecated', 'removed']), ''),
    body: v.pipe(v.string(), v.description('Body content of the changelog.')),
    hidden: v.pipe(v.optional(v.boolean(), true), v.description('Visibility of the changelog.')),
  }),
  v.metadata({ ref: 'changelog' }),
)

export type Changelog = v.InferOutput<typeof ChangelogSchema>

export const CondensedProjectDataSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'condensedProjectData' }),
)

export type CondensedProjectData = v.InferOutput<typeof CondensedProjectDataSchema>

export const CustomPageSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'customPage' }),
)

export type CustomPage = v.InferOutput<typeof CustomPageSchema>

export const DocSchemaPostSchema = v.pipe(
  v.union([v.any(), v.any()]),
  v.metadata({ ref: 'docSchemaPost' }),
)

export type DocSchemaPost = v.InferOutput<typeof DocSchemaPostSchema>

export const DocSchemaPutSchema = v.pipe(
  v.partial(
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
      parentDoc: v.pipe(
        v.string(),
        v.description("The parent doc's ID, if the page is a subpage."),
      ),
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
  ),
  v.metadata({ ref: 'docSchemaPut' }),
)

export type DocSchemaPut = v.InferOutput<typeof DocSchemaPutSchema>

export const DocSchemaResponseSchema = v.pipe(
  v.partial(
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
      parentDoc: v.pipe(
        v.string(),
        v.description("The parent doc's ID, if the page is a subpage."),
      ),
      error: v.partial(
        v.object({
          code: v.pipe(v.string(), v.description('The error code for docs with the "error" type.')),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'docSchemaResponse' }),
)

export type DocSchemaResponse = v.InferOutput<typeof DocSchemaResponseSchema>

export const VersionSchema = v.pipe(
  v.object({
    version: v.pipe(v.string(), v.description('Semantic Version')),
    codename: v.optional(v.pipe(v.string(), v.description('Dubbed name of version.'))),
    from: v.pipe(v.string(), v.description('Semantic Version to use as the base fork.')),
    is_stable: v.optional(
      v.pipe(v.boolean(), v.description('Should this be the **main** version?')),
    ),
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
  }),
  v.metadata({ ref: 'version' }),
)

export type Version = v.InferOutput<typeof VersionSchema>

export const JobOpeningSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'jobOpening' }),
)

export type JobOpening = v.InferOutput<typeof JobOpeningSchema>

export const ErrorAPIKEYEMPTYSchema = v.pipe(
  v.intersect([BaseErrorSchema, v.object({ error: v.optional(v.string(), 'APIKEY_EMPTY') })]),
  v.metadata({ ref: 'error_APIKEY_EMPTY' }),
)

export type ErrorAPIKEYEMPTY = v.InferOutput<typeof ErrorAPIKEYEMPTYSchema>

export const ErrorAPIKEYMISMATCHSchema = v.pipe(
  v.intersect([BaseErrorSchema, v.object({ error: v.optional(v.string(), 'APIKEY_MISMATCH') })]),
  v.metadata({ ref: 'error_APIKEY_MISMATCH' }),
)

export type ErrorAPIKEYMISMATCH = v.InferOutput<typeof ErrorAPIKEYMISMATCHSchema>

export const ErrorAPIKEYNOTFOUNDSchema = v.pipe(
  v.intersect([BaseErrorSchema, v.object({ error: v.optional(v.string(), 'APIKEY_NOTFOUND') })]),
  v.metadata({ ref: 'error_APIKEY_NOTFOUND' }),
)

export type ErrorAPIKEYNOTFOUND = v.InferOutput<typeof ErrorAPIKEYNOTFOUNDSchema>

export const ErrorAPPLYINVALIDEMAILSchema = v.pipe(
  v.intersect([
    BaseErrorSchema,
    v.object({ error: v.optional(v.string(), 'APPLY_INVALID_EMAIL') }),
  ]),
  v.metadata({ ref: 'error_APPLY_INVALID_EMAIL' }),
)

export type ErrorAPPLYINVALIDEMAIL = v.InferOutput<typeof ErrorAPPLYINVALIDEMAILSchema>

export const ErrorAPPLYINVALIDJOBSchema = v.pipe(
  v.intersect([BaseErrorSchema, v.object({ error: v.optional(v.string(), 'APPLY_INVALID_JOB') })]),
  v.metadata({ ref: 'error_APPLY_INVALID_JOB' }),
)

export type ErrorAPPLYINVALIDJOB = v.InferOutput<typeof ErrorAPPLYINVALIDJOBSchema>

export const ErrorAPPLYINVALIDNAMESchema = v.pipe(
  v.intersect([BaseErrorSchema, v.object({ error: v.optional(v.string(), 'APPLY_INVALID_NAME') })]),
  v.metadata({ ref: 'error_APPLY_INVALID_NAME' }),
)

export type ErrorAPPLYINVALIDNAME = v.InferOutput<typeof ErrorAPPLYINVALIDNAMESchema>

export const ErrorCATEGORYINVALIDSchema = v.pipe(
  v.intersect([BaseErrorSchema, v.object({ error: v.optional(v.string(), 'CATEGORY_INVALID') })]),
  v.metadata({ ref: 'error_CATEGORY_INVALID' }),
)

export type ErrorCATEGORYINVALID = v.InferOutput<typeof ErrorCATEGORYINVALIDSchema>

export const ErrorCATEGORYNOTFOUNDSchema = v.pipe(
  v.intersect([BaseErrorSchema, v.object({ error: v.optional(v.string(), 'CATEGORY_NOTFOUND') })]),
  v.metadata({ ref: 'error_CATEGORY_NOTFOUND' }),
)

export type ErrorCATEGORYNOTFOUND = v.InferOutput<typeof ErrorCATEGORYNOTFOUNDSchema>

export const ErrorCHANGELOGINVALIDSchema = v.pipe(
  v.intersect([BaseErrorSchema, v.object({ error: v.optional(v.string(), 'CHANGELOG_INVALID') })]),
  v.metadata({ ref: 'error_CHANGELOG_INVALID' }),
)

export type ErrorCHANGELOGINVALID = v.InferOutput<typeof ErrorCHANGELOGINVALIDSchema>

export const ErrorCHANGELOGNOTFOUNDSchema = v.pipe(
  v.intersect([BaseErrorSchema, v.object({ error: v.optional(v.string(), 'CHANGELOG_NOTFOUND') })]),
  v.metadata({ ref: 'error_CHANGELOG_NOTFOUND' }),
)

export type ErrorCHANGELOGNOTFOUND = v.InferOutput<typeof ErrorCHANGELOGNOTFOUNDSchema>

export const ErrorCUSTOMPAGEINVALIDSchema = v.pipe(
  v.intersect([BaseErrorSchema, v.object({ error: v.optional(v.string(), 'CUSTOMPAGE_INVALID') })]),
  v.metadata({ ref: 'error_CUSTOMPAGE_INVALID' }),
)

export type ErrorCUSTOMPAGEINVALID = v.InferOutput<typeof ErrorCUSTOMPAGEINVALIDSchema>

export const ErrorCUSTOMPAGENOTFOUNDSchema = v.pipe(
  v.intersect([
    BaseErrorSchema,
    v.object({ error: v.optional(v.string(), 'CUSTOMPAGE_NOTFOUND') }),
  ]),
  v.metadata({ ref: 'error_CUSTOMPAGE_NOTFOUND' }),
)

export type ErrorCUSTOMPAGENOTFOUND = v.InferOutput<typeof ErrorCUSTOMPAGENOTFOUNDSchema>

export const ErrorDOCINVALIDSchema = v.pipe(
  v.intersect([BaseErrorSchema, v.object({ error: v.optional(v.string(), 'DOC_INVALID') })]),
  v.metadata({ ref: 'error_DOC_INVALID' }),
)

export type ErrorDOCINVALID = v.InferOutput<typeof ErrorDOCINVALIDSchema>

export const ErrorDOCNOTFOUNDSchema = v.pipe(
  v.intersect([BaseErrorSchema, v.object({ error: v.optional(v.string(), 'DOC_NOTFOUND') })]),
  v.metadata({ ref: 'error_DOC_NOTFOUND' }),
)

export type ErrorDOCNOTFOUND = v.InferOutput<typeof ErrorDOCNOTFOUNDSchema>

export const ErrorENDPOINTNOTFOUNDSchema = v.pipe(
  v.intersect([BaseErrorSchema, v.object({ error: v.optional(v.string(), 'ENDPOINT_NOTFOUND') })]),
  v.metadata({ ref: 'error_ENDPOINT_NOTFOUND' }),
)

export type ErrorENDPOINTNOTFOUND = v.InferOutput<typeof ErrorENDPOINTNOTFOUNDSchema>

export const ErrorINTERNALERRORSchema = v.pipe(
  v.intersect([BaseErrorSchema, v.object({ error: v.optional(v.string(), 'INTERNAL_ERROR') })]),
  v.metadata({ ref: 'error_INTERNAL_ERROR' }),
)

export type ErrorINTERNALERROR = v.InferOutput<typeof ErrorINTERNALERRORSchema>

export const ErrorPROJECTNEEDSSTAGINGSchema = v.pipe(
  v.intersect([
    BaseErrorSchema,
    v.object({ error: v.optional(v.string(), 'PROJECT_NEEDSSTAGING') }),
  ]),
  v.metadata({ ref: 'error_PROJECT_NEEDSSTAGING' }),
)

export type ErrorPROJECTNEEDSSTAGING = v.InferOutput<typeof ErrorPROJECTNEEDSSTAGINGSchema>

export const ErrorPROJECTNOTFOUNDSchema = v.pipe(
  v.intersect([BaseErrorSchema, v.object({ error: v.optional(v.string(), 'PROJECT_NOTFOUND') })]),
  v.metadata({ ref: 'error_PROJECT_NOTFOUND' }),
)

export type ErrorPROJECTNOTFOUND = v.InferOutput<typeof ErrorPROJECTNOTFOUNDSchema>

export const ErrorRATELIMITEDSchema = v.pipe(
  v.intersect([BaseErrorSchema, v.object({ error: v.optional(v.string(), 'RATE_LIMITED') })]),
  v.metadata({ ref: 'error_RATE_LIMITED' }),
)

export type ErrorRATELIMITED = v.InferOutput<typeof ErrorRATELIMITEDSchema>

export const ErrorREGISTRYINVALIDSchema = v.pipe(
  v.intersect([BaseErrorSchema, v.object({ error: v.optional(v.string(), 'REGISTRY_INVALID') })]),
  v.metadata({ ref: 'error_REGISTRY_INVALID' }),
)

export type ErrorREGISTRYINVALID = v.InferOutput<typeof ErrorREGISTRYINVALIDSchema>

export const ErrorREGISTRYNOTFOUNDSchema = v.pipe(
  v.intersect([BaseErrorSchema, v.object({ error: v.optional(v.string(), 'REGISTRY_NOTFOUND') })]),
  v.metadata({ ref: 'error_REGISTRY_NOTFOUND' }),
)

export type ErrorREGISTRYNOTFOUND = v.InferOutput<typeof ErrorREGISTRYNOTFOUNDSchema>

export const ErrorSPECFILEEMPTYSchema = v.pipe(
  v.intersect([BaseErrorSchema, v.object({ error: v.optional(v.string(), 'SPEC_FILE_EMPTY') })]),
  v.metadata({ ref: 'error_SPEC_FILE_EMPTY' }),
)

export type ErrorSPECFILEEMPTY = v.InferOutput<typeof ErrorSPECFILEEMPTYSchema>

export const ErrorSPECIDDUPLICATESchema = v.pipe(
  v.intersect([BaseErrorSchema, v.object({ error: v.optional(v.string(), 'SPEC_ID_DUPLICATE') })]),
  v.metadata({ ref: 'error_SPEC_ID_DUPLICATE' }),
)

export type ErrorSPECIDDUPLICATE = v.InferOutput<typeof ErrorSPECIDDUPLICATESchema>

export const ErrorSPECIDINVALIDSchema = v.pipe(
  v.intersect([BaseErrorSchema, v.object({ error: v.optional(v.string(), 'SPEC_ID_INVALID') })]),
  v.metadata({ ref: 'error_SPEC_ID_INVALID' }),
)

export type ErrorSPECIDINVALID = v.InferOutput<typeof ErrorSPECIDINVALIDSchema>

export const ErrorSPECINVALIDSchema = v.pipe(
  v.intersect([BaseErrorSchema, v.object({ error: v.optional(v.string(), 'SPEC_INVALID') })]),
  v.metadata({ ref: 'error_SPEC_INVALID' }),
)

export type ErrorSPECINVALID = v.InferOutput<typeof ErrorSPECINVALIDSchema>

export const ErrorSPECINVALIDSCHEMASchema = v.pipe(
  v.intersect([
    BaseErrorSchema,
    v.object({ error: v.optional(v.string(), 'SPEC_INVALID_SCHEMA') }),
  ]),
  v.metadata({ ref: 'error_SPEC_INVALID_SCHEMA' }),
)

export type ErrorSPECINVALIDSCHEMA = v.InferOutput<typeof ErrorSPECINVALIDSCHEMASchema>

export const ErrorSPECNOTFOUNDSchema = v.pipe(
  v.intersect([BaseErrorSchema, v.object({ error: v.optional(v.string(), 'SPEC_NOTFOUND') })]),
  v.metadata({ ref: 'error_SPEC_NOTFOUND' }),
)

export type ErrorSPECNOTFOUND = v.InferOutput<typeof ErrorSPECNOTFOUNDSchema>

export const ErrorSPECTIMEOUTSchema = v.pipe(
  v.intersect([BaseErrorSchema, v.object({ error: v.optional(v.string(), 'SPEC_TIMEOUT') })]),
  v.metadata({ ref: 'error_SPEC_TIMEOUT' }),
)

export type ErrorSPECTIMEOUT = v.InferOutput<typeof ErrorSPECTIMEOUTSchema>

export const ErrorSPECVERSIONNOTFOUNDSchema = v.pipe(
  v.intersect([
    BaseErrorSchema,
    v.object({ error: v.optional(v.string(), 'SPEC_VERSION_NOTFOUND') }),
  ]),
  v.metadata({ ref: 'error_SPEC_VERSION_NOTFOUND' }),
)

export type ErrorSPECVERSIONNOTFOUND = v.InferOutput<typeof ErrorSPECVERSIONNOTFOUNDSchema>

export const ErrorUNEXPECTEDERRORSchema = v.pipe(
  v.intersect([BaseErrorSchema, v.object({ error: v.optional(v.string(), 'UNEXPECTED_ERROR') })]),
  v.metadata({ ref: 'error_UNEXPECTED_ERROR' }),
)

export type ErrorUNEXPECTEDERROR = v.InferOutput<typeof ErrorUNEXPECTEDERRORSchema>

export const ErrorVERSIONCANTDEMOTESTABLESchema = v.pipe(
  v.intersect([
    BaseErrorSchema,
    v.object({ error: v.optional(v.string(), 'VERSION_CANT_DEMOTE_STABLE') }),
  ]),
  v.metadata({ ref: 'error_VERSION_CANT_DEMOTE_STABLE' }),
)

export type ErrorVERSIONCANTDEMOTESTABLE = v.InferOutput<typeof ErrorVERSIONCANTDEMOTESTABLESchema>

export const ErrorVERSIONCANTREMOVESTABLESchema = v.pipe(
  v.intersect([
    BaseErrorSchema,
    v.object({ error: v.optional(v.string(), 'VERSION_CANT_REMOVE_STABLE') }),
  ]),
  v.metadata({ ref: 'error_VERSION_CANT_REMOVE_STABLE' }),
)

export type ErrorVERSIONCANTREMOVESTABLE = v.InferOutput<typeof ErrorVERSIONCANTREMOVESTABLESchema>

export const ErrorVERSIONDUPLICATESchema = v.pipe(
  v.intersect([BaseErrorSchema, v.object({ error: v.optional(v.string(), 'VERSION_DUPLICATE') })]),
  v.metadata({ ref: 'error_VERSION_DUPLICATE' }),
)

export type ErrorVERSIONDUPLICATE = v.InferOutput<typeof ErrorVERSIONDUPLICATESchema>

export const ErrorVERSIONEMPTYSchema = v.pipe(
  v.intersect([BaseErrorSchema, v.object({ error: v.optional(v.string(), 'VERSION_EMPTY') })]),
  v.metadata({ ref: 'error_VERSION_EMPTY' }),
)

export type ErrorVERSIONEMPTY = v.InferOutput<typeof ErrorVERSIONEMPTYSchema>

export const ErrorVERSIONFORKEMPTYSchema = v.pipe(
  v.intersect([BaseErrorSchema, v.object({ error: v.optional(v.string(), 'VERSION_FORK_EMPTY') })]),
  v.metadata({ ref: 'error_VERSION_FORK_EMPTY' }),
)

export type ErrorVERSIONFORKEMPTY = v.InferOutput<typeof ErrorVERSIONFORKEMPTYSchema>

export const ErrorVERSIONFORKNOTFOUNDSchema = v.pipe(
  v.intersect([
    BaseErrorSchema,
    v.object({ error: v.optional(v.string(), 'VERSION_FORK_NOTFOUND') }),
  ]),
  v.metadata({ ref: 'error_VERSION_FORK_NOTFOUND' }),
)

export type ErrorVERSIONFORKNOTFOUND = v.InferOutput<typeof ErrorVERSIONFORKNOTFOUNDSchema>

export const ErrorVERSIONINVALIDSchema = v.pipe(
  v.intersect([BaseErrorSchema, v.object({ error: v.optional(v.string(), 'VERSION_INVALID') })]),
  v.metadata({ ref: 'error_VERSION_INVALID' }),
)

export type ErrorVERSIONINVALID = v.InferOutput<typeof ErrorVERSIONINVALIDSchema>

export const ErrorVERSIONNOTFOUNDSchema = v.pipe(
  v.intersect([BaseErrorSchema, v.object({ error: v.optional(v.string(), 'VERSION_NOTFOUND') })]),
  v.metadata({ ref: 'error_VERSION_NOTFOUND' }),
)

export type ErrorVERSIONNOTFOUND = v.InferOutput<typeof ErrorVERSIONNOTFOUNDSchema>

export const SlugParamsSchema = resolver(v.string())
export const PageParamsSchema = resolver(
  v.pipe(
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
)
export const PerPageParamsSchema = resolver(
  v.pipe(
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
)
export const XReadmeVersionParamsSchema = resolver(v.string())
export const VersionIdParamsSchema = resolver(v.string())

export const LinkHeaderSchema = resolver(v.string())
export const XTotalCountHeaderSchema = resolver(v.string())

export const ApiKeySecurityScheme = { type: 'http', scheme: 'basic' }

export const AuthForbiddenResponse = {
  description: 'Unauthorized',
  content: { 'application/json': { schema: resolver(v.union([ErrorAPIKEYMISMATCHSchema])) } },
}
export const AuthUnauthorizedResponse = {
  description: 'Unauthorized',
  content: {
    'application/json': {
      schema: resolver(v.union([ErrorAPIKEYEMPTYSchema, ErrorAPIKEYNOTFOUNDSchema])),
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
