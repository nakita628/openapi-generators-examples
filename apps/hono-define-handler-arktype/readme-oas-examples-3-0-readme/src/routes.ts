import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const BaseErrorSchema = type({
  'error?': type('string').describe('An error code unique to the error received.'),
  'message?': type('string').describe('The reason why the error occured.'),
  'suggestion?': type('string').describe('A helpful suggestion for how to alleviate the error.'),
  'docs?': type('string.url').describe(
    'A [ReadMe Metrics](https://readme.com/metrics/) log URL where you can see more information the request that you made. If we have metrics URLs unavailable for your request, this URL will be a URL to our API Reference.',
  ),
  'help?': type('string').describe(
    'Information on where you can receive additional assistance from our wonderful support team.',
  ),
  'poem?': type('string[]').describe('A short poem we wrote you about your error.'),
})

export type BaseError = typeof BaseErrorSchema.infer

export const ApplySchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Your full name'),
  email: type('string.email').describe('A valid email we can reach you at.'),
  job: type(
    "'Front End Engineer' | 'Full Stack Engineer' | 'Head of Product' | 'Head of Solutions Engineering' | 'Product Designer'",
  ).describe("The job you're looking to apply for (https://readme.com/careers)."),
  'pronouns?': type('string').describe('Learn more at https://lgbtlifecenter.org/pronouns/'),
  'linkedin?': type('string.url').describe('What have you been up to the past few years?'),
  'github?': type('string.url').describe(
    'Or Bitbucket, Gitlab or anywhere else your code is hosted!',
  ),
  'coverLetter?': type('string').describe('What should we know about you?'),
  'dontReallyApply?': type('boolean').describe(
    'Want to play with the API but not actually apply? Set this to true.',
  ),
})

export type Apply = typeof ApplySchema.infer

export const CategorySchema = type({
  'title?': type('string').describe(
    'A short title for the category. This is what will show in the sidebar.',
  ),
  'type?': type("'reference' | 'guide'").describe(
    'A category can be part of your reference or guide documentation, which is determined by this field.',
  ),
})

export type Category = typeof CategorySchema.infer

export const ChangelogSchema = type({
  title: type('string').describe('Title of the changelog.'),
  'type?': "'' | 'added' | 'fixed' | 'improved' | 'deprecated' | 'removed'",
  body: type('string').describe('Body content of the changelog.'),
  'hidden?': type('boolean').describe('Visibility of the changelog.'),
})

export type Changelog = typeof ChangelogSchema.infer

export const CondensedProjectDataSchema = type({
  'name?': 'string',
  'subdomain?': 'string',
  'jwtSecret?': 'string',
  'baseUrl?': type('string.url').describe(
    'The base URL for the project. If the project is not running under a custom domain, it will be `https://projectSubdomain.readme.io`, otherwise it can either be or `https://example.com` or, in the case of an enterprise child project `https://example.com/projectSubdomain`.',
  ),
  'plan?': 'string',
})

export type CondensedProjectData = typeof CondensedProjectDataSchema.infer

export const CustomPageSchema = type({
  title: type('string').describe('Title of the custom page.'),
  'body?': type('string').describe('Body formatted in Markdown (displayed by default).'),
  'html?': type('string').describe(
    'Body formatted in HTML (sanitized, only displayed if `htmlmode` is **true**).',
  ),
  'htmlmode?': type('boolean').describe(
    '**true** if `html` should be displayed, **false** if `body` should be displayed.',
  ),
  'hidden?': type('boolean').describe('Visibility of the custom page.'),
})

export type CustomPage = typeof CustomPageSchema.infer

export const DocSchemaPostSchema = type('unknown | unknown')

export type DocSchemaPost = typeof DocSchemaPostSchema.infer

export const DocSchemaPutSchema = type({
  'title?': type('string').describe('Title of the page.'),
  'type?': type("'basic' | 'error' | 'link'").describe(
    'Type of the page. The available types all show up under the /docs/ URL path of your docs project (also known as the "guides" section). Can be "basic" (most common), "error" (page desribing an API error), or "link" (page that redirects to an external link).',
  ),
  'body?': type('string').describe(
    'Body content of the page, formatted in [ReadMe-flavored Markdown](https://docs.readme.com/rdmd/docs).',
  ),
  'category?': type('string').describe(
    'Category ID of the page, which you can get through [the **Get all categories** endpoint](https://docs.readme.com/main/reference/getcategories).',
  ),
  'hidden?': type('boolean').describe('Visibility of the page.'),
  'order?': type('number.integer').describe('The position of the page in your project sidebar.'),
  'parentDoc?': type('string').describe("The parent doc's ID, if the page is a subpage."),
  'error?': type({
    'code?': type('string').describe('The error code for docs with the "error" type.'),
  }),
  'categorySlug?': type('string').describe(
    'The slug of the category this page is associated with. You can get this through [the **Get all categories** endpoint](https://docs.readme.com/main/reference/getcategories). This field is an alternative to the `category` field.',
  ),
  'parentDocSlug?': type('string').describe(
    'If this page is a subpage, this field will be the slug of the parent document. You can get this through https://docs.readme.com/main/reference/docs#getdoc. This field is an alternative to the `parentDoc` field.',
  ),
  '+': 'delete',
})

export type DocSchemaPut = typeof DocSchemaPutSchema.infer

export const DocSchemaResponseSchema = type({
  'title?': type('string').describe('Title of the page.'),
  'type?': type("'basic' | 'error' | 'link'").describe(
    'Type of the page. The available types all show up under the /docs/ URL path of your docs project (also known as the "guides" section). Can be "basic" (most common), "error" (page desribing an API error), or "link" (page that redirects to an external link).',
  ),
  'body?': type('string').describe(
    'Body content of the page, formatted in [ReadMe-flavored Markdown](https://docs.readme.com/rdmd/docs).',
  ),
  'category?': type('string').describe(
    'Category ID of the page, which you can get through [the **Get all categories** endpoint](https://docs.readme.com/main/reference/getcategories).',
  ),
  'hidden?': type('boolean').describe('Visibility of the page.'),
  'order?': type('number.integer').describe('The position of the page in your project sidebar.'),
  'parentDoc?': type('string').describe("The parent doc's ID, if the page is a subpage."),
  'error?': type({
    'code?': type('string').describe('The error code for docs with the "error" type.'),
  }),
  '+': 'delete',
})

export type DocSchemaResponse = typeof DocSchemaResponseSchema.infer

export const VersionSchema = type({
  version: type('string').describe('Semantic Version'),
  'codename?': type('string').describe('Dubbed name of version.'),
  from: type('string').describe('Semantic Version to use as the base fork.'),
  'is_stable?': type('boolean').describe('Should this be the **main** version?'),
  'is_beta?': 'boolean',
  'is_hidden?': type('boolean').describe('Should this be publically accessible?'),
  'is_deprecated?': type('boolean').describe(
    'Should this be deprecated? Only allowed in PUT operations.',
  ),
})

export type Version = typeof VersionSchema.infer

export const JobOpeningSchema = type({
  'slug?': type('string').describe('A slugified version of the job opening title.'),
  'title?': type('string').describe('The job opening position.'),
  'description?': type('string').describe(
    'The description for this open position. This content is formatted as HTML.',
  ),
  'pullquote?': type('string').describe('A short pullquote for the open position.'),
  'location?': type('string').describe('Where this position is located at.'),
  'department?': type('string').describe("The internal organization you'll be working in."),
  'url?': type('string.url').describe('The place where you can apply for the position!'),
})

export type JobOpening = typeof JobOpeningSchema.infer

export const ErrorAPIKEYEMPTYSchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorAPIKEYEMPTY = typeof ErrorAPIKEYEMPTYSchema.infer

export const ErrorAPIKEYMISMATCHSchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorAPIKEYMISMATCH = typeof ErrorAPIKEYMISMATCHSchema.infer

export const ErrorAPIKEYNOTFOUNDSchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorAPIKEYNOTFOUND = typeof ErrorAPIKEYNOTFOUNDSchema.infer

export const ErrorAPPLYINVALIDEMAILSchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorAPPLYINVALIDEMAIL = typeof ErrorAPPLYINVALIDEMAILSchema.infer

export const ErrorAPPLYINVALIDJOBSchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorAPPLYINVALIDJOB = typeof ErrorAPPLYINVALIDJOBSchema.infer

export const ErrorAPPLYINVALIDNAMESchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorAPPLYINVALIDNAME = typeof ErrorAPPLYINVALIDNAMESchema.infer

export const ErrorCATEGORYINVALIDSchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorCATEGORYINVALID = typeof ErrorCATEGORYINVALIDSchema.infer

export const ErrorCATEGORYNOTFOUNDSchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorCATEGORYNOTFOUND = typeof ErrorCATEGORYNOTFOUNDSchema.infer

export const ErrorCHANGELOGINVALIDSchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorCHANGELOGINVALID = typeof ErrorCHANGELOGINVALIDSchema.infer

export const ErrorCHANGELOGNOTFOUNDSchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorCHANGELOGNOTFOUND = typeof ErrorCHANGELOGNOTFOUNDSchema.infer

export const ErrorCUSTOMPAGEINVALIDSchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorCUSTOMPAGEINVALID = typeof ErrorCUSTOMPAGEINVALIDSchema.infer

export const ErrorCUSTOMPAGENOTFOUNDSchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorCUSTOMPAGENOTFOUND = typeof ErrorCUSTOMPAGENOTFOUNDSchema.infer

export const ErrorDOCINVALIDSchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorDOCINVALID = typeof ErrorDOCINVALIDSchema.infer

export const ErrorDOCNOTFOUNDSchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorDOCNOTFOUND = typeof ErrorDOCNOTFOUNDSchema.infer

export const ErrorENDPOINTNOTFOUNDSchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorENDPOINTNOTFOUND = typeof ErrorENDPOINTNOTFOUNDSchema.infer

export const ErrorINTERNALERRORSchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorINTERNALERROR = typeof ErrorINTERNALERRORSchema.infer

export const ErrorPROJECTNEEDSSTAGINGSchema = type(BaseErrorSchema).and(
  type({ 'error?': 'string' }),
)

export type ErrorPROJECTNEEDSSTAGING = typeof ErrorPROJECTNEEDSSTAGINGSchema.infer

export const ErrorPROJECTNOTFOUNDSchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorPROJECTNOTFOUND = typeof ErrorPROJECTNOTFOUNDSchema.infer

export const ErrorRATELIMITEDSchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorRATELIMITED = typeof ErrorRATELIMITEDSchema.infer

export const ErrorREGISTRYINVALIDSchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorREGISTRYINVALID = typeof ErrorREGISTRYINVALIDSchema.infer

export const ErrorREGISTRYNOTFOUNDSchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorREGISTRYNOTFOUND = typeof ErrorREGISTRYNOTFOUNDSchema.infer

export const ErrorSPECFILEEMPTYSchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorSPECFILEEMPTY = typeof ErrorSPECFILEEMPTYSchema.infer

export const ErrorSPECIDDUPLICATESchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorSPECIDDUPLICATE = typeof ErrorSPECIDDUPLICATESchema.infer

export const ErrorSPECIDINVALIDSchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorSPECIDINVALID = typeof ErrorSPECIDINVALIDSchema.infer

export const ErrorSPECINVALIDSchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorSPECINVALID = typeof ErrorSPECINVALIDSchema.infer

export const ErrorSPECINVALIDSCHEMASchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorSPECINVALIDSCHEMA = typeof ErrorSPECINVALIDSCHEMASchema.infer

export const ErrorSPECNOTFOUNDSchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorSPECNOTFOUND = typeof ErrorSPECNOTFOUNDSchema.infer

export const ErrorSPECTIMEOUTSchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorSPECTIMEOUT = typeof ErrorSPECTIMEOUTSchema.infer

export const ErrorSPECVERSIONNOTFOUNDSchema = type(BaseErrorSchema).and(
  type({ 'error?': 'string' }),
)

export type ErrorSPECVERSIONNOTFOUND = typeof ErrorSPECVERSIONNOTFOUNDSchema.infer

export const ErrorUNEXPECTEDERRORSchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorUNEXPECTEDERROR = typeof ErrorUNEXPECTEDERRORSchema.infer

export const ErrorVERSIONCANTDEMOTESTABLESchema = type(BaseErrorSchema).and(
  type({ 'error?': 'string' }),
)

export type ErrorVERSIONCANTDEMOTESTABLE = typeof ErrorVERSIONCANTDEMOTESTABLESchema.infer

export const ErrorVERSIONCANTREMOVESTABLESchema = type(BaseErrorSchema).and(
  type({ 'error?': 'string' }),
)

export type ErrorVERSIONCANTREMOVESTABLE = typeof ErrorVERSIONCANTREMOVESTABLESchema.infer

export const ErrorVERSIONDUPLICATESchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorVERSIONDUPLICATE = typeof ErrorVERSIONDUPLICATESchema.infer

export const ErrorVERSIONEMPTYSchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorVERSIONEMPTY = typeof ErrorVERSIONEMPTYSchema.infer

export const ErrorVERSIONFORKEMPTYSchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorVERSIONFORKEMPTY = typeof ErrorVERSIONFORKEMPTYSchema.infer

export const ErrorVERSIONFORKNOTFOUNDSchema = type(BaseErrorSchema).and(
  type({ 'error?': 'string' }),
)

export type ErrorVERSIONFORKNOTFOUND = typeof ErrorVERSIONFORKNOTFOUNDSchema.infer

export const ErrorVERSIONINVALIDSchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorVERSIONINVALID = typeof ErrorVERSIONINVALIDSchema.infer

export const ErrorVERSIONNOTFOUNDSchema = type(BaseErrorSchema).and(type({ 'error?': 'string' }))

export type ErrorVERSIONNOTFOUND = typeof ErrorVERSIONNOTFOUNDSchema.infer

export const SlugParamsSchema = type('string')
export const PageParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 1')
export const PerPageParamsSchema = type('string')
  .pipe((data, ctx) => {
    const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
    return Number.isSafeInteger(value) ? value : ctx.error('an integer')
  })
  .to('number.integer >= 1 & number.integer <= 100')
export const XReadmeVersionParamsSchema = type('string')
export const VersionIdParamsSchema = type('string')

export const LinkHeaderSchema = type('string')
export const XTotalCountHeaderSchema = type('string')

export const ApiKeySecurityScheme = { type: 'http', scheme: 'basic' }

export const AuthForbiddenResponse = {
  description: 'Unauthorized',
  content: { 'application/json': { schema: ErrorAPIKEYMISMATCHSchema } },
}
export const AuthUnauthorizedResponse = {
  description: 'Unauthorized',
  content: {
    'application/json': { schema: type(ErrorAPIKEYEMPTYSchema).or(ErrorAPIKEYNOTFOUNDSchema) },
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
  param: { '~standard': type({ uuid: 'string' })['~standard'] },
  response: { '~standard': type({})['~standard'] },
})

export const getApiSpecificationHandler = defineHandler({
  query: {
    '~standard': type({
      'perPage?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-readme-version?': 'string' })['~standard'] },
})

export const postApiSpecificationHandler = defineHandler({
  header: { '~standard': type({ 'x-readme-version?': 'string' })['~standard'] },
  form: {
    '~standard': type({
      'spec?': type('File').describe('OpenAPI/Swagger file. We accept JSON or YAML.'),
    })['~standard'],
  },
})

export const putApiSpecificationIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  form: {
    '~standard': type({
      'spec?': type('File').describe('OpenAPI/Swagger file. We accept JSON or YAML.'),
    })['~standard'],
  },
})

export const deleteApiSpecificationIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getApplyHandler = defineHandler({
  response: { '~standard': type(JobOpeningSchema).array()['~standard'] },
})

export const postApplyHandler = defineHandler({ json: { '~standard': ApplySchema['~standard'] } })

export const getCategoriesHandler = defineHandler({
  query: {
    '~standard': type({
      'perPage?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
  header: { '~standard': type({ 'x-readme-version?': 'string' })['~standard'] },
})

export const postCategoriesHandler = defineHandler({
  header: { '~standard': type({ 'x-readme-version?': 'string' })['~standard'] },
  json: { '~standard': type(CategorySchema).and('unknown')['~standard'] },
})

export const getCategoriesSlugHandler = defineHandler({
  param: { '~standard': type({ slug: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-readme-version?': 'string' })['~standard'] },
})

export const putCategoriesSlugHandler = defineHandler({
  param: { '~standard': type({ slug: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-readme-version?': 'string' })['~standard'] },
  json: { '~standard': CategorySchema['~standard'] },
})

export const deleteCategoriesSlugHandler = defineHandler({
  param: { '~standard': type({ slug: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-readme-version?': 'string' })['~standard'] },
})

export const getCategoriesSlugDocsHandler = defineHandler({
  param: { '~standard': type({ slug: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-readme-version?': 'string' })['~standard'] },
})

export const getChangelogsHandler = defineHandler({
  query: {
    '~standard': type({
      'perPage?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
})

export const postChangelogsHandler = defineHandler({
  json: { '~standard': ChangelogSchema['~standard'] },
})

export const getChangelogsSlugHandler = defineHandler({
  param: { '~standard': type({ slug: 'string' })['~standard'] },
})

export const putChangelogsSlugHandler = defineHandler({
  param: { '~standard': type({ slug: 'string' })['~standard'] },
  json: { '~standard': ChangelogSchema['~standard'] },
})

export const deleteChangelogsSlugHandler = defineHandler({
  param: { '~standard': type({ slug: 'string' })['~standard'] },
})

export const getCustompagesHandler = defineHandler({
  query: {
    '~standard': type({
      'perPage?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
    })['~standard'],
  },
})

export const postCustompagesHandler = defineHandler({
  json: { '~standard': CustomPageSchema['~standard'] },
})

export const getCustompagesSlugHandler = defineHandler({
  param: { '~standard': type({ slug: 'string' })['~standard'] },
})

export const putCustompagesSlugHandler = defineHandler({
  param: { '~standard': type({ slug: 'string' })['~standard'] },
  json: { '~standard': CustomPageSchema['~standard'] },
})

export const deleteCustompagesSlugHandler = defineHandler({
  param: { '~standard': type({ slug: 'string' })['~standard'] },
})

export const getDocsSlugHandler = defineHandler({
  param: { '~standard': type({ slug: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-readme-version?': 'string' })['~standard'] },
  response: { '~standard': DocSchemaResponseSchema['~standard'] },
})

export const putDocsSlugHandler = defineHandler({
  param: { '~standard': type({ slug: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-readme-version?': 'string' })['~standard'] },
  json: { '~standard': DocSchemaPutSchema['~standard'] },
  response: { '~standard': DocSchemaResponseSchema['~standard'] },
})

export const deleteDocsSlugHandler = defineHandler({
  param: { '~standard': type({ slug: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-readme-version?': 'string' })['~standard'] },
})

export const getDocsSlugProductionHandler = defineHandler({
  param: { '~standard': type({ slug: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-readme-version?': 'string' })['~standard'] },
  response: { '~standard': DocSchemaResponseSchema['~standard'] },
})

export const postDocsHandler = defineHandler({
  header: { '~standard': type({ 'x-readme-version?': 'string' })['~standard'] },
  json: { '~standard': DocSchemaPostSchema['~standard'] },
  response: { '~standard': DocSchemaResponseSchema['~standard'] },
})

export const postDocsSearchHandler = defineHandler({
  query: { '~standard': type({ search: 'string' })['~standard'] },
  header: { '~standard': type({ 'x-readme-version?': 'string' })['~standard'] },
})

export const getHandler = defineHandler({
  response: { '~standard': CondensedProjectDataSchema['~standard'] },
})

export const getSchemaHandler = defineHandler({
  response: { '~standard': type('unknown')['~standard'] },
})

export const getVersionHandler = defineHandler({})

export const postVersionHandler = defineHandler({
  json: { '~standard': VersionSchema['~standard'] },
})

export const getVersionVersionIdHandler = defineHandler({
  param: { '~standard': type({ versionId: 'string' })['~standard'] },
})

export const putVersionVersionIdHandler = defineHandler({
  param: { '~standard': type({ versionId: 'string' })['~standard'] },
  json: { '~standard': VersionSchema['~standard'] },
})

export const deleteVersionVersionIdHandler = defineHandler({
  param: { '~standard': type({ versionId: 'string' })['~standard'] },
})
