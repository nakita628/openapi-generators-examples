import { type, scope } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const StatusCountSchema = type({
  'Count?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'StatusId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'StatusCount' })

export type StatusCount = typeof StatusCountSchema.infer

export const PagingInfoSchema = type({
  'GlobalStatusCounts?': type(StatusCountSchema).array(),
  'GlobalTotal?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Skip?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'StatusCounts?': type(StatusCountSchema).array(),
  'Take?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Total?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'PagingInfo' })

export type PagingInfo = typeof PagingInfoSchema.infer

export const MemberForDateSchema = type({
  'Constituency?': 'string',
  'ListAs?': 'string',
  'MnisId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Name?': 'string',
  'Party?': 'string',
  'PartyColour?': 'string',
  'PartyId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'PhotoUrl?': 'string',
  'PimsId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Status?': 'string',
}).configure({ ref: 'MemberForDate' })

export type MemberForDate = typeof MemberForDateSchema.infer

export const PublishedEarlyDayMotionSchema = type({
  'AmendmentSuffix?': 'string',
  'AmendmentToMotionId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'DateTabled?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'Id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'MemberId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'MotionText?': 'string',
  'PrayingAgainstNegativeStatutoryInstrumentId?':
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  'PrimarySponsor?': MemberForDateSchema,
  'SponsorsCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Status?': "'Published' | 'Withdrawn'",
  'StatusDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'StatutoryInstrumentNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'StatutoryInstrumentTitle?': 'string',
  'StatutoryInstrumentYear?': 'string',
  'Title?': 'string',
  'UIN?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'UINWithAmendmentSuffix?': 'string',
}).configure({ ref: 'PublishedEarlyDayMotion' })

export type PublishedEarlyDayMotion = typeof PublishedEarlyDayMotionSchema.infer

export const ApiResponseListPublishedEarlyDayMotionSchema = type({
  'Errors?': 'string[]',
  'PagingInfo?': PagingInfoSchema,
  'Response?': type(PublishedEarlyDayMotionSchema).array(),
  'StatusCode?': type.enumerated(
    'Continue',
    'SwitchingProtocols',
    'OK',
    'Created',
    'Accepted',
    'NonAuthoritativeInformation',
    'NoContent',
    'ResetContent',
    'PartialContent',
    'MultipleChoices',
    'Ambiguous',
    'MovedPermanently',
    'Moved',
    'Found',
    'Redirect',
    'SeeOther',
    'RedirectMethod',
    'NotModified',
    'UseProxy',
    'Unused',
    'TemporaryRedirect',
    'RedirectKeepVerb',
    'BadRequest',
    'Unauthorized',
    'PaymentRequired',
    'Forbidden',
    'NotFound',
    'MethodNotAllowed',
    'NotAcceptable',
    'ProxyAuthenticationRequired',
    'RequestTimeout',
    'Conflict',
    'Gone',
    'LengthRequired',
    'PreconditionFailed',
    'RequestEntityTooLarge',
    'RequestUriTooLong',
    'UnsupportedMediaType',
    'RequestedRangeNotSatisfiable',
    'ExpectationFailed',
    'UpgradeRequired',
    'InternalServerError',
    'NotImplemented',
    'BadGateway',
    'ServiceUnavailable',
    'GatewayTimeout',
    'HttpVersionNotSupported',
  ),
  'Success?': 'boolean',
}).configure({ ref: 'ApiResponse_List_PublishedEarlyDayMotion_' })

export type ApiResponseListPublishedEarlyDayMotion =
  typeof ApiResponseListPublishedEarlyDayMotionSchema.infer

export const PublishedOralQuestionTimeSchema = type({
  'AnsweringBodyNames?': 'string',
  'AnsweringMinisterTitles?': 'string',
  'AnsweringWhen?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'DeadlineWhen?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'Id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'SubstantiveTime?': 'string',
  'TopicalTime?': 'string',
}).configure({ ref: 'PublishedOralQuestionTime' })

export type PublishedOralQuestionTime = typeof PublishedOralQuestionTimeSchema.infer

export const ApiResponseListPublishedOralQuestionTimeSchema = type({
  'Errors?': 'string[]',
  'PagingInfo?': PagingInfoSchema,
  'Response?': type(PublishedOralQuestionTimeSchema).array(),
  'StatusCode?': type.enumerated(
    'Continue',
    'SwitchingProtocols',
    'OK',
    'Created',
    'Accepted',
    'NonAuthoritativeInformation',
    'NoContent',
    'ResetContent',
    'PartialContent',
    'MultipleChoices',
    'Ambiguous',
    'MovedPermanently',
    'Moved',
    'Found',
    'Redirect',
    'SeeOther',
    'RedirectMethod',
    'NotModified',
    'UseProxy',
    'Unused',
    'TemporaryRedirect',
    'RedirectKeepVerb',
    'BadRequest',
    'Unauthorized',
    'PaymentRequired',
    'Forbidden',
    'NotFound',
    'MethodNotAllowed',
    'NotAcceptable',
    'ProxyAuthenticationRequired',
    'RequestTimeout',
    'Conflict',
    'Gone',
    'LengthRequired',
    'PreconditionFailed',
    'RequestEntityTooLarge',
    'RequestUriTooLong',
    'UnsupportedMediaType',
    'RequestedRangeNotSatisfiable',
    'ExpectationFailed',
    'UpgradeRequired',
    'InternalServerError',
    'NotImplemented',
    'BadGateway',
    'ServiceUnavailable',
    'GatewayTimeout',
    'HttpVersionNotSupported',
  ),
  'Success?': 'boolean',
}).configure({ ref: 'ApiResponse_List_PublishedOralQuestionTime_' })

export type ApiResponseListPublishedOralQuestionTime =
  typeof ApiResponseListPublishedOralQuestionTimeSchema.infer

export const PublishedOralQuestionSchema = type({
  'AnsweringBody?': 'string',
  'AnsweringBodyId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'AnsweringMinister?': MemberForDateSchema,
  'AnsweringMinisterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'AnsweringMinisterTitle?': 'string',
  'AnsweringWhen?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'AskingMember?': MemberForDateSchema,
  'AskingMemberId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'DeclarableInterestDetail?': 'string',
  'HansardLink?': 'string',
  'Id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'Number?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'QuestionText?': 'string',
  'QuestionType?': "'Substantive' | 'Topical'",
  'RemovedFromToBeAskedWhen?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'Status?':
    "'Submitted' | 'Carded' | 'Unsaved' | 'ReadyForShuffle' | 'ToBeAsked' | 'ShuffleUnsuccessful' | 'Withdrawn' | 'Unstarred' | 'Draft' | 'ForReview' | 'Unasked' | 'Transferred'",
  'TabledWhen?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'UIN?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'PublishedOralQuestion' })

export type PublishedOralQuestion = typeof PublishedOralQuestionSchema.infer

export const ApiResponseListPublishedOralQuestionSchema = type({
  'Errors?': 'string[]',
  'PagingInfo?': PagingInfoSchema,
  'Response?': type(PublishedOralQuestionSchema).array(),
  'StatusCode?': type.enumerated(
    'Continue',
    'SwitchingProtocols',
    'OK',
    'Created',
    'Accepted',
    'NonAuthoritativeInformation',
    'NoContent',
    'ResetContent',
    'PartialContent',
    'MultipleChoices',
    'Ambiguous',
    'MovedPermanently',
    'Moved',
    'Found',
    'Redirect',
    'SeeOther',
    'RedirectMethod',
    'NotModified',
    'UseProxy',
    'Unused',
    'TemporaryRedirect',
    'RedirectKeepVerb',
    'BadRequest',
    'Unauthorized',
    'PaymentRequired',
    'Forbidden',
    'NotFound',
    'MethodNotAllowed',
    'NotAcceptable',
    'ProxyAuthenticationRequired',
    'RequestTimeout',
    'Conflict',
    'Gone',
    'LengthRequired',
    'PreconditionFailed',
    'RequestEntityTooLarge',
    'RequestUriTooLong',
    'UnsupportedMediaType',
    'RequestedRangeNotSatisfiable',
    'ExpectationFailed',
    'UpgradeRequired',
    'InternalServerError',
    'NotImplemented',
    'BadGateway',
    'ServiceUnavailable',
    'GatewayTimeout',
    'HttpVersionNotSupported',
  ),
  'Success?': 'boolean',
}).configure({ ref: 'ApiResponse_List_PublishedOralQuestion_' })

export type ApiResponseListPublishedOralQuestion =
  typeof ApiResponseListPublishedOralQuestionSchema.infer

export const PublishedWrittenQuestionSchema = type({
  'Answer?': 'string',
  'AnsweredWhen?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'AnsweringBody?': 'string',
  'AnsweringBodyId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'AnsweringMinister?': MemberForDateSchema,
  'AnsweringMinisterId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'AnsweringMinisterTitle?': 'string',
  'AskingMember?': MemberForDateSchema,
  'AskingMemberId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'DueForAnswer?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'Id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'QuestionText?': 'string',
  'QuestionType?': "'NamedDay' | 'Ordinary'",
  'TabledWhen?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'UIN?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
}).configure({ ref: 'PublishedWrittenQuestion' })

export type PublishedWrittenQuestion = typeof PublishedWrittenQuestionSchema.infer

export const ApiResponseListPublishedWrittenQuestionSchema = type({
  'Errors?': 'string[]',
  'PagingInfo?': PagingInfoSchema,
  'Response?': type(PublishedWrittenQuestionSchema).array(),
  'StatusCode?': type.enumerated(
    'Continue',
    'SwitchingProtocols',
    'OK',
    'Created',
    'Accepted',
    'NonAuthoritativeInformation',
    'NoContent',
    'ResetContent',
    'PartialContent',
    'MultipleChoices',
    'Ambiguous',
    'MovedPermanently',
    'Moved',
    'Found',
    'Redirect',
    'SeeOther',
    'RedirectMethod',
    'NotModified',
    'UseProxy',
    'Unused',
    'TemporaryRedirect',
    'RedirectKeepVerb',
    'BadRequest',
    'Unauthorized',
    'PaymentRequired',
    'Forbidden',
    'NotFound',
    'MethodNotAllowed',
    'NotAcceptable',
    'ProxyAuthenticationRequired',
    'RequestTimeout',
    'Conflict',
    'Gone',
    'LengthRequired',
    'PreconditionFailed',
    'RequestEntityTooLarge',
    'RequestUriTooLong',
    'UnsupportedMediaType',
    'RequestedRangeNotSatisfiable',
    'ExpectationFailed',
    'UpgradeRequired',
    'InternalServerError',
    'NotImplemented',
    'BadGateway',
    'ServiceUnavailable',
    'GatewayTimeout',
    'HttpVersionNotSupported',
  ),
  'Success?': 'boolean',
}).configure({ ref: 'ApiResponse_List_PublishedWrittenQuestion_' })

export type ApiResponseListPublishedWrittenQuestion =
  typeof ApiResponseListPublishedWrittenQuestionSchema.infer

export const ApiResponseObjectSchema = type({
  'Errors?': 'string[]',
  'PagingInfo?': PagingInfoSchema,
  'Response?': type({}),
  'StatusCode?': type.enumerated(
    'Continue',
    'SwitchingProtocols',
    'OK',
    'Created',
    'Accepted',
    'NonAuthoritativeInformation',
    'NoContent',
    'ResetContent',
    'PartialContent',
    'MultipleChoices',
    'Ambiguous',
    'MovedPermanently',
    'Moved',
    'Found',
    'Redirect',
    'SeeOther',
    'RedirectMethod',
    'NotModified',
    'UseProxy',
    'Unused',
    'TemporaryRedirect',
    'RedirectKeepVerb',
    'BadRequest',
    'Unauthorized',
    'PaymentRequired',
    'Forbidden',
    'NotFound',
    'MethodNotAllowed',
    'NotAcceptable',
    'ProxyAuthenticationRequired',
    'RequestTimeout',
    'Conflict',
    'Gone',
    'LengthRequired',
    'PreconditionFailed',
    'RequestEntityTooLarge',
    'RequestUriTooLong',
    'UnsupportedMediaType',
    'RequestedRangeNotSatisfiable',
    'ExpectationFailed',
    'UpgradeRequired',
    'InternalServerError',
    'NotImplemented',
    'BadGateway',
    'ServiceUnavailable',
    'GatewayTimeout',
    'HttpVersionNotSupported',
  ),
  'Success?': 'boolean',
}).configure({ ref: 'ApiResponse_Object_' })

export type ApiResponseObject = typeof ApiResponseObjectSchema.infer

export const PublishedEarlyDayMotionSponsorSchema = type({
  'CreatedWhen?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'Id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'IsWithdrawn?': 'boolean',
  'Member?': MemberForDateSchema,
  'MemberId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'SponsoringOrder?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
  'WithdrawnDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
}).configure({ ref: 'PublishedEarlyDayMotionSponsor' })

export type PublishedEarlyDayMotionSponsor = typeof PublishedEarlyDayMotionSponsorSchema.infer

export const PublishedEarlyDayMotionDetailsSchema = scope({
  MemberForDateSchema: MemberForDateSchema,
  PublishedEarlyDayMotionSponsorSchema: PublishedEarlyDayMotionSponsorSchema,
  PublishedEarlyDayMotionDetailsSchema: {
    'AmendmentSuffix?': 'string',
    'AmendmentToMotionId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'Amendments?': 'PublishedEarlyDayMotionDetailsSchema[]',
    'DateTabled?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'Id?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'MemberId?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'MotionText?': 'string',
    'PrayingAgainstNegativeStatutoryInstrumentId?':
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    'PrimarySponsor?': 'MemberForDateSchema',
    'Sponsors?': 'PublishedEarlyDayMotionSponsorSchema[]',
    'SponsorsCount?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'Status?': "'Published' | 'Withdrawn'",
    'StatusDate?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    'StatutoryInstrumentNumber?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'StatutoryInstrumentTitle?': 'string',
    'StatutoryInstrumentYear?': 'string',
    'Title?': 'string',
    'UIN?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
    'UINWithAmendmentSuffix?': 'string',
  },
})
  .export()
  .PublishedEarlyDayMotionDetailsSchema.configure({ ref: 'PublishedEarlyDayMotionDetails' })

export type PublishedEarlyDayMotionDetails = typeof PublishedEarlyDayMotionDetailsSchema.infer

export const ApiResponsePublishedEarlyDayMotionDetailsSchema = type({
  'Errors?': 'string[]',
  'PagingInfo?': PagingInfoSchema,
  'Response?': PublishedEarlyDayMotionDetailsSchema,
  'StatusCode?': type.enumerated(
    'Continue',
    'SwitchingProtocols',
    'OK',
    'Created',
    'Accepted',
    'NonAuthoritativeInformation',
    'NoContent',
    'ResetContent',
    'PartialContent',
    'MultipleChoices',
    'Ambiguous',
    'MovedPermanently',
    'Moved',
    'Found',
    'Redirect',
    'SeeOther',
    'RedirectMethod',
    'NotModified',
    'UseProxy',
    'Unused',
    'TemporaryRedirect',
    'RedirectKeepVerb',
    'BadRequest',
    'Unauthorized',
    'PaymentRequired',
    'Forbidden',
    'NotFound',
    'MethodNotAllowed',
    'NotAcceptable',
    'ProxyAuthenticationRequired',
    'RequestTimeout',
    'Conflict',
    'Gone',
    'LengthRequired',
    'PreconditionFailed',
    'RequestEntityTooLarge',
    'RequestUriTooLong',
    'UnsupportedMediaType',
    'RequestedRangeNotSatisfiable',
    'ExpectationFailed',
    'UpgradeRequired',
    'InternalServerError',
    'NotImplemented',
    'BadGateway',
    'ServiceUnavailable',
    'GatewayTimeout',
    'HttpVersionNotSupported',
  ),
  'Success?': 'boolean',
}).configure({ ref: 'ApiResponse_PublishedEarlyDayMotionDetails_' })

export type ApiResponsePublishedEarlyDayMotionDetails =
  typeof ApiResponsePublishedEarlyDayMotionDetailsSchema.infer

export const PublishedEarlyDayMotionQueryParametersSchema = type({
  'CurrentStatusDateEnd?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Early Day Motions where the current status has been set on or before the date provided. Date format YYYY-MM-DD.',
  ),
  'CurrentStatusDateStart?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Early Day Motions where the current status has been set on or after the date provided. Date format YYYY-MM-DD.',
  ),
  'EdmIds?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe('Early Day Motions with an ID in the list provided.'),
  'IncludeSponsoredByMember?': type('boolean').describe(
    'Include Early Day Motions sponsored by Member specified',
  ),
  'IsPrayer?': type('boolean').describe(
    'Early Day Motions which are a prayer against a Negative Statutory Instrument.',
  ),
  'MemberId?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Return Early Day Motions tabled by Member with ID provided.',
  ),
  'OrderBy?': type(
    "'DateTabledAsc' | 'DateTabledDesc' | 'TitleAsc' | 'TitleDesc' | 'SignatureCountAsc' | 'SignatureCountDesc'",
  ).describe('Order results by date tabled, title or signature count. Default is date tabled.'),
  'SearchTerm?': type('string').describe(
    'Early Day Motions where the title includes the search term provided.',
  ),
  'Skip?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of records to skip from the first, default is 0.',
  ),
  'Statuses?': type("'Published' | 'Withdrawn'")
    .array()
    .describe('Early Day Motions where current status is in the selected list.'),
  'TabledEndDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Early Day Motions where the date tabled is on or before the date provided. Date format YYYY-MM-DD.',
  ),
  'TabledStartDate?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Early Day Motions where the date tabled is on or after the date provided. Date format YYYY-MM-DD.',
  ),
  'Take?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of records to return, default is 25, maximum is 100.',
  ),
  'UINWithAmendmentSuffix?': type('string').describe(
    'Early Day Motions with an UINWithAmendmentSuffix provided.',
  ),
}).configure({ ref: 'PublishedEarlyDayMotionQueryParameters' })

export type PublishedEarlyDayMotionQueryParameters =
  typeof PublishedEarlyDayMotionQueryParametersSchema.infer

export const PublishedOralQuestionQueryParametersSchema = type({
  'AnsweringBodyIds?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe(
      'Which answering body is to respond. A list of answering bodies can be found <a target="_blank" href="http://data.parliament.uk/membersdataplatform/services/mnis/referencedata/AnsweringBodies/">here</a>.',
    ),
  'AnsweringDateEnd?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Oral Questions where the answering date has been set on or before the date provided. Date format YYYY-MM-DD.',
  ),
  'AnsweringDateStart?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Oral Questions where the answering date has been set on or after the date provided. Date format YYYY-MM-DD.',
  ),
  'AskingMemberIds?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe(
      'The ID of the member asking the question. Lists of member IDs for each house are available <a href="http://data.parliament.uk/membersdataplatform/services/mnis/members/query/house=Commons" target="_blank">Commons</a> and <a href="http://data.parliament.uk/membersdataplatform/services/mnis/members/query/house=Lords" target="_blank">Lords</a>.',
    ),
  'OralQuestionTimeId?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Oral Questions where the question is within the question time with the ID provided'),
  'QuestionType?': type("'Substantive' | 'Topical'").describe(
    'Oral Questions where the question type is the selected type, substantive or topical.',
  ),
  'Skip?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of records to skip from the first, default is 0.',
  ),
  'Take?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of records to return, default is 25, maximum is 100.',
  ),
  'UINs?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe(
      'The UIN for the question - note that UINs reset at the start of each Parliamentary session.',
    ),
}).configure({ ref: 'PublishedOralQuestionQueryParameters' })

export type PublishedOralQuestionQueryParameters =
  typeof PublishedOralQuestionQueryParametersSchema.infer

export const PublishedOralQuestionTimeQueryParametersSchema = type({
  'AnsweringBodyIds?': type('number.integer >= -2147483648 & number.integer <= 2147483647')
    .array()
    .describe(
      'Which answering body is to respond. A list of answering bodies can be found <a target="_blank" href="http://data.parliament.uk/membersdataplatform/services/mnis/referencedata/AnsweringBodies/">here</a>.',
    ),
  'AnsweringDateEnd?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Oral Questions Time where the answering date has been set on or before the date provided. Date format YYYY-MM-DD.',
  ),
  'AnsweringDateStart?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Oral Questions Time where the answering date has been set on or after the date provided. Date format YYYY-MM-DD.',
  ),
  'DeadlineDateEnd?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Oral Questions Time where the deadline date has been set on or before the date provided. Date format YYYY-MM-DD.',
  ),
  'DeadlineDateStart?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Oral Questions Time where the deadline date has been set on or after the date provided. Date format YYYY-MM-DD.',
  ),
  'OralQuestionTimeId?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('Identifier of the OQT'),
  'Skip?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of records to skip from the first, default is 0.',
  ),
  'Take?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The number of records to return, default is 25, maximum is 100.',
  ),
}).configure({ ref: 'PublishedOralQuestionTimeQueryParameters' })

export type PublishedOralQuestionTimeQueryParameters =
  typeof PublishedOralQuestionTimeQueryParametersSchema.infer
