import { resolver, validator } from 'hono-openapi'
import {
  Type,
  Codec,
  type Static,
  type StaticDecode,
  type StaticEncode,
  type TSchema,
} from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const BaseErrorSchema = Type.Object(
  {
    error: Type.Optional(
      Type.String({ description: 'An error code unique to the error received.' }),
    ),
    message: Type.Optional(Type.String({ description: 'The reason why the error occured.' })),
    suggestion: Type.Optional(
      Type.String({ description: 'A helpful suggestion for how to alleviate the error.' }),
    ),
    docs: Type.Optional(
      Type.String({
        description:
          'A [ReadMe Metrics](https://readme.com/metrics/) log URL where you can see more information the request that you made. If we have metrics URLs unavailable for your request, this URL will be a URL to our API Reference.',
        examples: ['https://docs.readme.com/logs/6883d0ee-cf79-447a-826f-a48f7d5bdf5f'],
      }),
    ),
    help: Type.Optional(
      Type.String({
        description:
          'Information on where you can receive additional assistance from our wonderful support team.',
        examples: ['If you need help, email support@readme.io'],
      }),
    ),
    poem: Type.Optional(
      Type.Array(Type.String(), {
        description: 'A short poem we wrote you about your error.',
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
  },
  { ref: 'baseError' },
)

export type BaseError = Static<typeof BaseErrorSchema>

export const ApplySchema = Type.Object(
  {
    name: Type.Optional(
      Type.String({ minLength: 1, description: 'Your full name', default: 'Your Name' }),
    ),
    email: Type.Optional(
      Type.String({
        format: 'email',
        description: 'A valid email we can reach you at.',
        default: 'you@example.com',
      }),
    ),
    job: Type.Optional(
      Type.Union(
        [
          Type.Literal('Front End Engineer'),
          Type.Literal('Full Stack Engineer'),
          Type.Literal('Head of Product'),
          Type.Literal('Head of Solutions Engineering'),
          Type.Literal('Product Designer'),
        ],
        {
          description: "The job you're looking to apply for (https://readme.com/careers).",
          default: 'Front End Engineer',
        },
      ),
    ),
    pronouns: Type.Optional(
      Type.String({ description: 'Learn more at https://lgbtlifecenter.org/pronouns/' }),
    ),
    linkedin: Type.Optional(
      Type.String({ description: 'What have you been up to the past few years?' }),
    ),
    github: Type.Optional(
      Type.String({ description: 'Or Bitbucket, Gitlab or anywhere else your code is hosted!' }),
    ),
    coverLetter: Type.Optional(Type.String({ description: 'What should we know about you?' })),
    dontReallyApply: Type.Optional(
      Type.Boolean({
        description: 'Want to play with the API but not actually apply? Set this to true.',
        default: false,
      }),
    ),
  },
  { ref: 'apply' },
)

export type Apply = Static<typeof ApplySchema>

export const CategorySchema = Type.Object(
  {
    title: Type.Optional(
      Type.String({
        description: 'A short title for the category. This is what will show in the sidebar.',
      }),
    ),
    type: Type.Optional(
      Type.Union([Type.Literal('reference'), Type.Literal('guide')], {
        description:
          'A category can be part of your reference or guide documentation, which is determined by this field.',
        default: 'guide',
      }),
    ),
  },
  { ref: 'category' },
)

export type Category = Static<typeof CategorySchema>

export const ChangelogSchema = Type.Object(
  {
    title: Type.String({ description: 'Title of the changelog.' }),
    type: Type.Optional(
      Type.Union(
        [
          Type.Literal(''),
          Type.Literal('added'),
          Type.Literal('fixed'),
          Type.Literal('improved'),
          Type.Literal('deprecated'),
          Type.Literal('removed'),
        ],
        { default: '' },
      ),
    ),
    body: Type.String({ description: 'Body content of the changelog.' }),
    hidden: Type.Optional(
      Type.Boolean({ description: 'Visibility of the changelog.', default: true }),
    ),
  },
  { ref: 'changelog' },
)

export type Changelog = Static<typeof ChangelogSchema>

export const CondensedProjectDataSchema = Type.Object(
  {
    name: Type.Optional(Type.String()),
    subdomain: Type.Optional(Type.String()),
    jwtSecret: Type.Optional(Type.String()),
    baseUrl: Type.Optional(
      Type.String({
        description:
          'The base URL for the project. If the project is not running under a custom domain, it will be `https://projectSubdomain.readme.io`, otherwise it can either be or `https://example.com` or, in the case of an enterprise child project `https://example.com/projectSubdomain`.',
      }),
    ),
    plan: Type.Optional(Type.String()),
  },
  { ref: 'condensedProjectData' },
)

export type CondensedProjectData = Static<typeof CondensedProjectDataSchema>

export const CustomPageSchema = Type.Object(
  {
    title: Type.String({ description: 'Title of the custom page.' }),
    body: Type.Optional(
      Type.String({ description: 'Body formatted in Markdown (displayed by default).' }),
    ),
    html: Type.Optional(
      Type.String({
        description:
          'Body formatted in HTML (sanitized, only displayed if `htmlmode` is **true**).',
      }),
    ),
    htmlmode: Type.Optional(
      Type.Boolean({
        description:
          '**true** if `html` should be displayed, **false** if `body` should be displayed.',
        default: false,
      }),
    ),
    hidden: Type.Optional(
      Type.Boolean({ description: 'Visibility of the custom page.', default: true }),
    ),
  },
  { ref: 'customPage' },
)

export type CustomPage = Static<typeof CustomPageSchema>

export const DocSchemaPostSchema = Type.Union([Type.Any(), Type.Any()], { ref: 'docSchemaPost' })

export type DocSchemaPost = Static<typeof DocSchemaPostSchema>

export const DocSchemaPutSchema = Type.Object(
  {
    title: Type.Optional(Type.String({ description: 'Title of the page.' })),
    type: Type.Optional(
      Type.Union([Type.Literal('basic'), Type.Literal('error'), Type.Literal('link')], {
        description:
          'Type of the page. The available types all show up under the /docs/ URL path of your docs project (also known as the "guides" section). Can be "basic" (most common), "error" (page desribing an API error), or "link" (page that redirects to an external link).',
      }),
    ),
    body: Type.Optional(
      Type.String({
        description:
          'Body content of the page, formatted in [ReadMe-flavored Markdown](https://docs.readme.com/rdmd/docs).',
      }),
    ),
    category: Type.Optional(
      Type.String({
        description:
          'Category ID of the page, which you can get through [the **Get all categories** endpoint](https://docs.readme.com/main/reference/getcategories).',
      }),
    ),
    hidden: Type.Optional(Type.Boolean({ description: 'Visibility of the page.' })),
    order: Type.Optional(
      Type.Integer({
        description: 'The position of the page in your project sidebar.',
        examples: [999],
      }),
    ),
    parentDoc: Type.Optional(
      Type.String({ description: "The parent doc's ID, if the page is a subpage." }),
    ),
    error: Type.Optional(
      Type.Object({
        code: Type.Optional(
          Type.String({ description: 'The error code for docs with the "error" type.' }),
        ),
      }),
    ),
    categorySlug: Type.Optional(
      Type.String({
        description:
          'The slug of the category this page is associated with. You can get this through [the **Get all categories** endpoint](https://docs.readme.com/main/reference/getcategories). This field is an alternative to the `category` field.',
      }),
    ),
    parentDocSlug: Type.Optional(
      Type.String({
        description:
          'If this page is a subpage, this field will be the slug of the parent document. You can get this through https://docs.readme.com/main/reference/docs#getdoc. This field is an alternative to the `parentDoc` field.',
      }),
    ),
  },
  { ref: 'docSchemaPut' },
)

export type DocSchemaPut = Static<typeof DocSchemaPutSchema>

export const DocSchemaResponseSchema = Type.Object(
  {
    title: Type.Optional(Type.String({ description: 'Title of the page.' })),
    type: Type.Optional(
      Type.Union([Type.Literal('basic'), Type.Literal('error'), Type.Literal('link')], {
        description:
          'Type of the page. The available types all show up under the /docs/ URL path of your docs project (also known as the "guides" section). Can be "basic" (most common), "error" (page desribing an API error), or "link" (page that redirects to an external link).',
      }),
    ),
    body: Type.Optional(
      Type.String({
        description:
          'Body content of the page, formatted in [ReadMe-flavored Markdown](https://docs.readme.com/rdmd/docs).',
      }),
    ),
    category: Type.Optional(
      Type.String({
        description:
          'Category ID of the page, which you can get through [the **Get all categories** endpoint](https://docs.readme.com/main/reference/getcategories).',
      }),
    ),
    hidden: Type.Optional(Type.Boolean({ description: 'Visibility of the page.' })),
    order: Type.Optional(
      Type.Integer({
        description: 'The position of the page in your project sidebar.',
        examples: [999],
      }),
    ),
    parentDoc: Type.Optional(
      Type.String({ description: "The parent doc's ID, if the page is a subpage." }),
    ),
    error: Type.Optional(
      Type.Object({
        code: Type.Optional(
          Type.String({ description: 'The error code for docs with the "error" type.' }),
        ),
      }),
    ),
  },
  { ref: 'docSchemaResponse' },
)

export type DocSchemaResponse = Static<typeof DocSchemaResponseSchema>

export const VersionSchema = Type.Object(
  {
    version: Type.String({ description: 'Semantic Version' }),
    codename: Type.Optional(Type.String({ description: 'Dubbed name of version.' })),
    from: Type.String({ description: 'Semantic Version to use as the base fork.' }),
    is_stable: Type.Optional(Type.Boolean({ description: 'Should this be the **main** version?' })),
    is_beta: Type.Optional(Type.Boolean({ default: true })),
    is_hidden: Type.Optional(
      Type.Boolean({ description: 'Should this be publically accessible?' }),
    ),
    is_deprecated: Type.Optional(
      Type.Boolean({ description: 'Should this be deprecated? Only allowed in PUT operations.' }),
    ),
  },
  { ref: 'version' },
)

export type Version = Static<typeof VersionSchema>

export const JobOpeningSchema = Type.Object(
  {
    slug: Type.Optional(
      Type.String({
        description: 'A slugified version of the job opening title.',
        examples: ['api-engineer'],
      }),
    ),
    title: Type.Optional(
      Type.String({ description: 'The job opening position.', examples: ['API Engineer'] }),
    ),
    description: Type.Optional(
      Type.String({
        description: 'The description for this open position. This content is formatted as HTML.',
      }),
    ),
    pullquote: Type.Optional(
      Type.String({
        description: 'A short pullquote for the open position.',
        examples: ['Deeply knowledgeable of the web, HTTP, and the API space.'],
      }),
    ),
    location: Type.Optional(
      Type.String({ description: 'Where this position is located at.', examples: ['Remote'] }),
    ),
    department: Type.Optional(
      Type.String({
        description: "The internal organization you'll be working in.",
        examples: ['Engineering'],
      }),
    ),
    url: Type.Optional(
      Type.String({ description: 'The place where you can apply for the position!' }),
    ),
  },
  { ref: 'jobOpening' },
)

export type JobOpening = Static<typeof JobOpeningSchema>

export const ErrorAPIKEYEMPTYSchema = Type.Intersect(
  [
    BaseErrorSchema,
    Type.Object({ error: Type.Optional(Type.String({ default: 'APIKEY_EMPTY' })) }),
  ],
  { ref: 'error_APIKEY_EMPTY' },
)

export type ErrorAPIKEYEMPTY = Static<typeof ErrorAPIKEYEMPTYSchema>

export const ErrorAPIKEYMISMATCHSchema = Type.Intersect(
  [
    BaseErrorSchema,
    Type.Object({ error: Type.Optional(Type.String({ default: 'APIKEY_MISMATCH' })) }),
  ],
  { ref: 'error_APIKEY_MISMATCH' },
)

export type ErrorAPIKEYMISMATCH = Static<typeof ErrorAPIKEYMISMATCHSchema>

export const ErrorAPIKEYNOTFOUNDSchema = Type.Intersect(
  [
    BaseErrorSchema,
    Type.Object({ error: Type.Optional(Type.String({ default: 'APIKEY_NOTFOUND' })) }),
  ],
  { ref: 'error_APIKEY_NOTFOUND' },
)

export type ErrorAPIKEYNOTFOUND = Static<typeof ErrorAPIKEYNOTFOUNDSchema>

export const ErrorAPPLYINVALIDEMAILSchema = Type.Intersect(
  [
    BaseErrorSchema,
    Type.Object({ error: Type.Optional(Type.String({ default: 'APPLY_INVALID_EMAIL' })) }),
  ],
  { ref: 'error_APPLY_INVALID_EMAIL' },
)

export type ErrorAPPLYINVALIDEMAIL = Static<typeof ErrorAPPLYINVALIDEMAILSchema>

export const ErrorAPPLYINVALIDJOBSchema = Type.Intersect(
  [
    BaseErrorSchema,
    Type.Object({ error: Type.Optional(Type.String({ default: 'APPLY_INVALID_JOB' })) }),
  ],
  { ref: 'error_APPLY_INVALID_JOB' },
)

export type ErrorAPPLYINVALIDJOB = Static<typeof ErrorAPPLYINVALIDJOBSchema>

export const ErrorAPPLYINVALIDNAMESchema = Type.Intersect(
  [
    BaseErrorSchema,
    Type.Object({ error: Type.Optional(Type.String({ default: 'APPLY_INVALID_NAME' })) }),
  ],
  { ref: 'error_APPLY_INVALID_NAME' },
)

export type ErrorAPPLYINVALIDNAME = Static<typeof ErrorAPPLYINVALIDNAMESchema>

export const ErrorCATEGORYINVALIDSchema = Type.Intersect(
  [
    BaseErrorSchema,
    Type.Object({ error: Type.Optional(Type.String({ default: 'CATEGORY_INVALID' })) }),
  ],
  { ref: 'error_CATEGORY_INVALID' },
)

export type ErrorCATEGORYINVALID = Static<typeof ErrorCATEGORYINVALIDSchema>

export const ErrorCATEGORYNOTFOUNDSchema = Type.Intersect(
  [
    BaseErrorSchema,
    Type.Object({ error: Type.Optional(Type.String({ default: 'CATEGORY_NOTFOUND' })) }),
  ],
  { ref: 'error_CATEGORY_NOTFOUND' },
)

export type ErrorCATEGORYNOTFOUND = Static<typeof ErrorCATEGORYNOTFOUNDSchema>

export const ErrorCHANGELOGINVALIDSchema = Type.Intersect(
  [
    BaseErrorSchema,
    Type.Object({ error: Type.Optional(Type.String({ default: 'CHANGELOG_INVALID' })) }),
  ],
  { ref: 'error_CHANGELOG_INVALID' },
)

export type ErrorCHANGELOGINVALID = Static<typeof ErrorCHANGELOGINVALIDSchema>

export const ErrorCHANGELOGNOTFOUNDSchema = Type.Intersect(
  [
    BaseErrorSchema,
    Type.Object({ error: Type.Optional(Type.String({ default: 'CHANGELOG_NOTFOUND' })) }),
  ],
  { ref: 'error_CHANGELOG_NOTFOUND' },
)

export type ErrorCHANGELOGNOTFOUND = Static<typeof ErrorCHANGELOGNOTFOUNDSchema>

export const ErrorCUSTOMPAGEINVALIDSchema = Type.Intersect(
  [
    BaseErrorSchema,
    Type.Object({ error: Type.Optional(Type.String({ default: 'CUSTOMPAGE_INVALID' })) }),
  ],
  { ref: 'error_CUSTOMPAGE_INVALID' },
)

export type ErrorCUSTOMPAGEINVALID = Static<typeof ErrorCUSTOMPAGEINVALIDSchema>

export const ErrorCUSTOMPAGENOTFOUNDSchema = Type.Intersect(
  [
    BaseErrorSchema,
    Type.Object({ error: Type.Optional(Type.String({ default: 'CUSTOMPAGE_NOTFOUND' })) }),
  ],
  { ref: 'error_CUSTOMPAGE_NOTFOUND' },
)

export type ErrorCUSTOMPAGENOTFOUND = Static<typeof ErrorCUSTOMPAGENOTFOUNDSchema>

export const ErrorDOCINVALIDSchema = Type.Intersect(
  [BaseErrorSchema, Type.Object({ error: Type.Optional(Type.String({ default: 'DOC_INVALID' })) })],
  { ref: 'error_DOC_INVALID' },
)

export type ErrorDOCINVALID = Static<typeof ErrorDOCINVALIDSchema>

export const ErrorDOCNOTFOUNDSchema = Type.Intersect(
  [
    BaseErrorSchema,
    Type.Object({ error: Type.Optional(Type.String({ default: 'DOC_NOTFOUND' })) }),
  ],
  { ref: 'error_DOC_NOTFOUND' },
)

export type ErrorDOCNOTFOUND = Static<typeof ErrorDOCNOTFOUNDSchema>

export const ErrorENDPOINTNOTFOUNDSchema = Type.Intersect(
  [
    BaseErrorSchema,
    Type.Object({ error: Type.Optional(Type.String({ default: 'ENDPOINT_NOTFOUND' })) }),
  ],
  { ref: 'error_ENDPOINT_NOTFOUND' },
)

export type ErrorENDPOINTNOTFOUND = Static<typeof ErrorENDPOINTNOTFOUNDSchema>

export const ErrorINTERNALERRORSchema = Type.Intersect(
  [
    BaseErrorSchema,
    Type.Object({ error: Type.Optional(Type.String({ default: 'INTERNAL_ERROR' })) }),
  ],
  { ref: 'error_INTERNAL_ERROR' },
)

export type ErrorINTERNALERROR = Static<typeof ErrorINTERNALERRORSchema>

export const ErrorPROJECTNEEDSSTAGINGSchema = Type.Intersect(
  [
    BaseErrorSchema,
    Type.Object({ error: Type.Optional(Type.String({ default: 'PROJECT_NEEDSSTAGING' })) }),
  ],
  { ref: 'error_PROJECT_NEEDSSTAGING' },
)

export type ErrorPROJECTNEEDSSTAGING = Static<typeof ErrorPROJECTNEEDSSTAGINGSchema>

export const ErrorPROJECTNOTFOUNDSchema = Type.Intersect(
  [
    BaseErrorSchema,
    Type.Object({ error: Type.Optional(Type.String({ default: 'PROJECT_NOTFOUND' })) }),
  ],
  { ref: 'error_PROJECT_NOTFOUND' },
)

export type ErrorPROJECTNOTFOUND = Static<typeof ErrorPROJECTNOTFOUNDSchema>

export const ErrorRATELIMITEDSchema = Type.Intersect(
  [
    BaseErrorSchema,
    Type.Object({ error: Type.Optional(Type.String({ default: 'RATE_LIMITED' })) }),
  ],
  { ref: 'error_RATE_LIMITED' },
)

export type ErrorRATELIMITED = Static<typeof ErrorRATELIMITEDSchema>

export const ErrorREGISTRYINVALIDSchema = Type.Intersect(
  [
    BaseErrorSchema,
    Type.Object({ error: Type.Optional(Type.String({ default: 'REGISTRY_INVALID' })) }),
  ],
  { ref: 'error_REGISTRY_INVALID' },
)

export type ErrorREGISTRYINVALID = Static<typeof ErrorREGISTRYINVALIDSchema>

export const ErrorREGISTRYNOTFOUNDSchema = Type.Intersect(
  [
    BaseErrorSchema,
    Type.Object({ error: Type.Optional(Type.String({ default: 'REGISTRY_NOTFOUND' })) }),
  ],
  { ref: 'error_REGISTRY_NOTFOUND' },
)

export type ErrorREGISTRYNOTFOUND = Static<typeof ErrorREGISTRYNOTFOUNDSchema>

export const ErrorSPECFILEEMPTYSchema = Type.Intersect(
  [
    BaseErrorSchema,
    Type.Object({ error: Type.Optional(Type.String({ default: 'SPEC_FILE_EMPTY' })) }),
  ],
  { ref: 'error_SPEC_FILE_EMPTY' },
)

export type ErrorSPECFILEEMPTY = Static<typeof ErrorSPECFILEEMPTYSchema>

export const ErrorSPECIDDUPLICATESchema = Type.Intersect(
  [
    BaseErrorSchema,
    Type.Object({ error: Type.Optional(Type.String({ default: 'SPEC_ID_DUPLICATE' })) }),
  ],
  { ref: 'error_SPEC_ID_DUPLICATE' },
)

export type ErrorSPECIDDUPLICATE = Static<typeof ErrorSPECIDDUPLICATESchema>

export const ErrorSPECIDINVALIDSchema = Type.Intersect(
  [
    BaseErrorSchema,
    Type.Object({ error: Type.Optional(Type.String({ default: 'SPEC_ID_INVALID' })) }),
  ],
  { ref: 'error_SPEC_ID_INVALID' },
)

export type ErrorSPECIDINVALID = Static<typeof ErrorSPECIDINVALIDSchema>

export const ErrorSPECINVALIDSchema = Type.Intersect(
  [
    BaseErrorSchema,
    Type.Object({ error: Type.Optional(Type.String({ default: 'SPEC_INVALID' })) }),
  ],
  { ref: 'error_SPEC_INVALID' },
)

export type ErrorSPECINVALID = Static<typeof ErrorSPECINVALIDSchema>

export const ErrorSPECINVALIDSCHEMASchema = Type.Intersect(
  [
    BaseErrorSchema,
    Type.Object({ error: Type.Optional(Type.String({ default: 'SPEC_INVALID_SCHEMA' })) }),
  ],
  { ref: 'error_SPEC_INVALID_SCHEMA' },
)

export type ErrorSPECINVALIDSCHEMA = Static<typeof ErrorSPECINVALIDSCHEMASchema>

export const ErrorSPECNOTFOUNDSchema = Type.Intersect(
  [
    BaseErrorSchema,
    Type.Object({ error: Type.Optional(Type.String({ default: 'SPEC_NOTFOUND' })) }),
  ],
  { ref: 'error_SPEC_NOTFOUND' },
)

export type ErrorSPECNOTFOUND = Static<typeof ErrorSPECNOTFOUNDSchema>

export const ErrorSPECTIMEOUTSchema = Type.Intersect(
  [
    BaseErrorSchema,
    Type.Object({ error: Type.Optional(Type.String({ default: 'SPEC_TIMEOUT' })) }),
  ],
  { ref: 'error_SPEC_TIMEOUT' },
)

export type ErrorSPECTIMEOUT = Static<typeof ErrorSPECTIMEOUTSchema>

export const ErrorSPECVERSIONNOTFOUNDSchema = Type.Intersect(
  [
    BaseErrorSchema,
    Type.Object({ error: Type.Optional(Type.String({ default: 'SPEC_VERSION_NOTFOUND' })) }),
  ],
  { ref: 'error_SPEC_VERSION_NOTFOUND' },
)

export type ErrorSPECVERSIONNOTFOUND = Static<typeof ErrorSPECVERSIONNOTFOUNDSchema>

export const ErrorUNEXPECTEDERRORSchema = Type.Intersect(
  [
    BaseErrorSchema,
    Type.Object({ error: Type.Optional(Type.String({ default: 'UNEXPECTED_ERROR' })) }),
  ],
  { ref: 'error_UNEXPECTED_ERROR' },
)

export type ErrorUNEXPECTEDERROR = Static<typeof ErrorUNEXPECTEDERRORSchema>

export const ErrorVERSIONCANTDEMOTESTABLESchema = Type.Intersect(
  [
    BaseErrorSchema,
    Type.Object({ error: Type.Optional(Type.String({ default: 'VERSION_CANT_DEMOTE_STABLE' })) }),
  ],
  { ref: 'error_VERSION_CANT_DEMOTE_STABLE' },
)

export type ErrorVERSIONCANTDEMOTESTABLE = Static<typeof ErrorVERSIONCANTDEMOTESTABLESchema>

export const ErrorVERSIONCANTREMOVESTABLESchema = Type.Intersect(
  [
    BaseErrorSchema,
    Type.Object({ error: Type.Optional(Type.String({ default: 'VERSION_CANT_REMOVE_STABLE' })) }),
  ],
  { ref: 'error_VERSION_CANT_REMOVE_STABLE' },
)

export type ErrorVERSIONCANTREMOVESTABLE = Static<typeof ErrorVERSIONCANTREMOVESTABLESchema>

export const ErrorVERSIONDUPLICATESchema = Type.Intersect(
  [
    BaseErrorSchema,
    Type.Object({ error: Type.Optional(Type.String({ default: 'VERSION_DUPLICATE' })) }),
  ],
  { ref: 'error_VERSION_DUPLICATE' },
)

export type ErrorVERSIONDUPLICATE = Static<typeof ErrorVERSIONDUPLICATESchema>

export const ErrorVERSIONEMPTYSchema = Type.Intersect(
  [
    BaseErrorSchema,
    Type.Object({ error: Type.Optional(Type.String({ default: 'VERSION_EMPTY' })) }),
  ],
  { ref: 'error_VERSION_EMPTY' },
)

export type ErrorVERSIONEMPTY = Static<typeof ErrorVERSIONEMPTYSchema>

export const ErrorVERSIONFORKEMPTYSchema = Type.Intersect(
  [
    BaseErrorSchema,
    Type.Object({ error: Type.Optional(Type.String({ default: 'VERSION_FORK_EMPTY' })) }),
  ],
  { ref: 'error_VERSION_FORK_EMPTY' },
)

export type ErrorVERSIONFORKEMPTY = Static<typeof ErrorVERSIONFORKEMPTYSchema>

export const ErrorVERSIONFORKNOTFOUNDSchema = Type.Intersect(
  [
    BaseErrorSchema,
    Type.Object({ error: Type.Optional(Type.String({ default: 'VERSION_FORK_NOTFOUND' })) }),
  ],
  { ref: 'error_VERSION_FORK_NOTFOUND' },
)

export type ErrorVERSIONFORKNOTFOUND = Static<typeof ErrorVERSIONFORKNOTFOUNDSchema>

export const ErrorVERSIONINVALIDSchema = Type.Intersect(
  [
    BaseErrorSchema,
    Type.Object({ error: Type.Optional(Type.String({ default: 'VERSION_INVALID' })) }),
  ],
  { ref: 'error_VERSION_INVALID' },
)

export type ErrorVERSIONINVALID = Static<typeof ErrorVERSIONINVALIDSchema>

export const ErrorVERSIONNOTFOUNDSchema = Type.Intersect(
  [
    BaseErrorSchema,
    Type.Object({ error: Type.Optional(Type.String({ default: 'VERSION_NOTFOUND' })) }),
  ],
  { ref: 'error_VERSION_NOTFOUND' },
)

export type ErrorVERSIONNOTFOUND = Static<typeof ErrorVERSIONNOTFOUNDSchema>

export const SlugParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const PageParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
          (value) => Number(value) >= 1,
          () => 'must be >= 1',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const PerPageParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Optional(
      Codec(
        Type.Refine(
          Type.Refine(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
            (value) => Number(value) >= 1,
            () => 'must be >= 1',
          ),
          (value) => Number(value) <= 100,
          () => 'must be <= 100',
        ),
      )
        .Decode((value) => Number(value))
        .Encode((value) => String(value)),
    ),
  ),
)
export const XReadmeVersionParamsSchema = resolver(toStandardSchemaV1(Type.String()))
export const VersionIdParamsSchema = resolver(toStandardSchemaV1(Type.String()))

export const LinkHeaderSchema = resolver(toStandardSchemaV1(Type.String()))
export const XTotalCountHeaderSchema = resolver(toStandardSchemaV1(Type.String()))

export const ApiKeySecurityScheme = { type: 'http', scheme: 'basic' }

export const AuthForbiddenResponse = {
  description: 'Unauthorized',
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(Type.Union([ErrorAPIKEYMISMATCHSchema]))),
    },
  },
}
export const AuthUnauthorizedResponse = {
  description: 'Unauthorized',
  content: {
    'application/json': {
      schema: resolver(
        toStandardSchemaV1(Type.Union([ErrorAPIKEYEMPTYSchema, ErrorAPIKEYNOTFOUNDSchema])),
      ),
    },
  },
}
export const ErrorAPIKEYEMPTYResponse = {
  description: 'An API key was not supplied.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorAPIKEYEMPTYSchema)) } },
}
export const ErrorAPIKEYMISMATCHResponse = {
  description: "The API key doesn't match the project.",
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ErrorAPIKEYMISMATCHSchema)) },
  },
}
export const ErrorAPIKEYNOTFOUNDResponse = {
  description: "The API key couldn't be located.",
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ErrorAPIKEYNOTFOUNDSchema)) },
  },
}
export const ErrorAPPLYINVALIDEMAILResponse = {
  description: 'You need to provide a valid email.',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ErrorAPPLYINVALIDEMAILSchema)) },
  },
}
export const ErrorAPPLYINVALIDJOBResponse = {
  description: 'You need to provide a job.',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ErrorAPPLYINVALIDJOBSchema)) },
  },
}
export const ErrorAPPLYINVALIDNAMEResponse = {
  description: 'You need to provide a name.',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ErrorAPPLYINVALIDNAMESchema)) },
  },
}
export const ErrorCATEGORYINVALIDResponse = {
  description: "The category couldn't be saved.",
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ErrorCATEGORYINVALIDSchema)) },
  },
}
export const ErrorCATEGORYNOTFOUNDResponse = {
  description: "The category couldn't be found.",
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ErrorCATEGORYNOTFOUNDSchema)) },
  },
}
export const ErrorCHANGELOGINVALIDResponse = {
  description: "The changelog couldn't be saved.",
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ErrorCHANGELOGINVALIDSchema)) },
  },
}
export const ErrorCHANGELOGNOTFOUNDResponse = {
  description: "The changelog couldn't be found.",
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ErrorCHANGELOGNOTFOUNDSchema)) },
  },
}
export const ErrorCUSTOMPAGEINVALIDResponse = {
  description: "The page couldn't be saved.",
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ErrorCUSTOMPAGEINVALIDSchema)) },
  },
}
export const ErrorCUSTOMPAGENOTFOUNDResponse = {
  description: "The custom page couldn't be found.",
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ErrorCUSTOMPAGENOTFOUNDSchema)) },
  },
}
export const ErrorDOCINVALIDResponse = {
  description: "The doc couldn't be saved.",
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorDOCINVALIDSchema)) } },
}
export const ErrorDOCNOTFOUNDResponse = {
  description: "The doc couldn't be found.",
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorDOCNOTFOUNDSchema)) } },
}
export const ErrorENDPOINTNOTFOUNDResponse = {
  description: "The endpoint doesn't exist.",
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ErrorENDPOINTNOTFOUNDSchema)) },
  },
}
export const ErrorINTERNALERRORResponse = {
  description: 'An unknown error has occurred.',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ErrorINTERNALERRORSchema)) },
  },
}
export const ErrorPROJECTNEEDSSTAGINGResponse = {
  description: 'The project does not have staging enabled.',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ErrorPROJECTNEEDSSTAGINGSchema)) },
  },
}
export const ErrorPROJECTNOTFOUNDResponse = {
  description: "The project couldn't be found.",
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ErrorPROJECTNOTFOUNDSchema)) },
  },
}
export const ErrorRATELIMITEDResponse = {
  description: 'The request has been rate limited.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorRATELIMITEDSchema)) } },
}
export const ErrorREGISTRYINVALIDResponse = {
  description: "The registry entry couldn't be found.",
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ErrorREGISTRYINVALIDSchema)) },
  },
}
export const ErrorREGISTRYNOTFOUNDResponse = {
  description: "The registry entry couldn't be found.",
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ErrorREGISTRYNOTFOUNDSchema)) },
  },
}
export const ErrorSPECFILEEMPTYResponse = {
  description: "A spec file wasn't included.",
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ErrorSPECFILEEMPTYSchema)) },
  },
}
export const ErrorSPECIDDUPLICATEResponse = {
  description: 'The spec ID already tied to another version.',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ErrorSPECIDDUPLICATESchema)) },
  },
}
export const ErrorSPECIDINVALIDResponse = {
  description: "The spec ID isn't valid.",
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ErrorSPECIDINVALIDSchema)) },
  },
}
export const ErrorSPECINVALIDResponse = {
  description: "The uploaded spec isn't valid JSON or YAML.",
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSPECINVALIDSchema)) } },
}
export const ErrorSPECINVALIDSCHEMAResponse = {
  description: 'The uploaded spec has OpenAPI validation errors.',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ErrorSPECINVALIDSCHEMASchema)) },
  },
}
export const ErrorSPECNOTFOUNDResponse = {
  description: "The spec couldn't be found.",
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ErrorSPECNOTFOUNDSchema)) },
  },
}
export const ErrorSPECTIMEOUTResponse = {
  description: 'The spec upload timed out.',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSPECTIMEOUTSchema)) } },
}
export const ErrorSPECVERSIONNOTFOUNDResponse = {
  description: "The spec version couldn't be found.",
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ErrorSPECVERSIONNOTFOUNDSchema)) },
  },
}
export const ErrorUNEXPECTEDERRORResponse = {
  description: 'An unknown error has occurred.',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ErrorUNEXPECTEDERRORSchema)) },
  },
}
export const ErrorVERSIONCANTDEMOTESTABLEResponse = {
  description: "A stable version can't be demoted.",
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ErrorVERSIONCANTDEMOTESTABLESchema)),
    },
  },
}
export const ErrorVERSIONCANTREMOVESTABLEResponse = {
  description: "A stable version can't be removed.",
  content: {
    'application/json': {
      schema: resolver(toStandardSchemaV1(ErrorVERSIONCANTREMOVESTABLESchema)),
    },
  },
}
export const ErrorVERSIONDUPLICATEResponse = {
  description: 'The version already exists.',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ErrorVERSIONDUPLICATESchema)) },
  },
}
export const ErrorVERSIONEMPTYResponse = {
  description: 'No version was supplied.',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ErrorVERSIONEMPTYSchema)) },
  },
}
export const ErrorVERSIONFORKEMPTYResponse = {
  description: 'New versions need to be forked from an existing version.',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ErrorVERSIONFORKEMPTYSchema)) },
  },
}
export const ErrorVERSIONFORKNOTFOUNDResponse = {
  description: "The version couldn't be found.",
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ErrorVERSIONFORKNOTFOUNDSchema)) },
  },
}
export const ErrorVERSIONINVALIDResponse = {
  description: 'The version is invalid.',
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ErrorVERSIONINVALIDSchema)) },
  },
}
export const ErrorVERSIONNOTFOUNDResponse = {
  description: "The version couldn't be found.",
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(ErrorVERSIONNOTFOUNDSchema)) },
  },
}
