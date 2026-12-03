import { t } from 'elysia'

export const StatusCountSchema = t.Object({
  Count: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  StatusId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const PagingInfoSchema = t.Object({
  GlobalStatusCounts: t.Optional(t.Array(StatusCountSchema)),
  GlobalTotal: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  Skip: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  StatusCounts: t.Optional(t.Array(StatusCountSchema)),
  Take: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  Total: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const MemberForDateSchema = t.Object({
  Constituency: t.Optional(t.String()),
  ListAs: t.Optional(t.String()),
  MnisId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  Name: t.Optional(t.String()),
  Party: t.Optional(t.String()),
  PartyColour: t.Optional(t.String()),
  PartyId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  PhotoUrl: t.ReadonlyOptional(t.String({ readOnly: true })),
  PimsId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  Status: t.Optional(t.String()),
})

export const PublishedEarlyDayMotionSchema = t.Object({
  AmendmentSuffix: t.Optional(t.String()),
  AmendmentToMotionId: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  DateTabled: t.Optional(t.Date()),
  Id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  MemberId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  MotionText: t.Optional(t.String()),
  PrayingAgainstNegativeStatutoryInstrumentId: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  PrimarySponsor: t.Optional(MemberForDateSchema),
  SponsorsCount: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  Status: t.Optional(t.UnionEnum(['Published', 'Withdrawn'], { default: undefined })),
  StatusDate: t.Optional(t.Date()),
  StatutoryInstrumentNumber: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  StatutoryInstrumentTitle: t.Optional(t.String()),
  StatutoryInstrumentYear: t.Optional(t.String()),
  Title: t.Optional(t.String()),
  UIN: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  UINWithAmendmentSuffix: t.Optional(t.String()),
})

export const ApiResponseListPublishedEarlyDayMotionSchema = t.Object({
  Errors: t.Optional(t.Array(t.String())),
  PagingInfo: t.Optional(PagingInfoSchema),
  Response: t.Optional(t.Array(PublishedEarlyDayMotionSchema)),
  StatusCode: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  ),
  Success: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
})

export const PublishedOralQuestionTimeSchema = t.Object({
  AnsweringBodyNames: t.ReadonlyOptional(t.String({ readOnly: true })),
  AnsweringMinisterTitles: t.ReadonlyOptional(t.String({ readOnly: true })),
  AnsweringWhen: t.Optional(t.Date()),
  DeadlineWhen: t.Optional(t.Date()),
  Id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  SubstantiveTime: t.Optional(t.String()),
  TopicalTime: t.Optional(t.String()),
})

export const ApiResponseListPublishedOralQuestionTimeSchema = t.Object({
  Errors: t.Optional(t.Array(t.String())),
  PagingInfo: t.Optional(PagingInfoSchema),
  Response: t.Optional(t.Array(PublishedOralQuestionTimeSchema)),
  StatusCode: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  ),
  Success: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
})

export const PublishedOralQuestionSchema = t.Object({
  AnsweringBody: t.Optional(t.String()),
  AnsweringBodyId: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  AnsweringMinister: t.Optional(MemberForDateSchema),
  AnsweringMinisterId: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  AnsweringMinisterTitle: t.Optional(t.String()),
  AnsweringWhen: t.Optional(t.Date()),
  AskingMember: t.Optional(MemberForDateSchema),
  AskingMemberId: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  DeclarableInterestDetail: t.Optional(t.String()),
  HansardLink: t.Optional(t.String()),
  Id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  Number: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  QuestionText: t.Optional(t.String()),
  QuestionType: t.Optional(t.UnionEnum(['Substantive', 'Topical'], { default: undefined })),
  RemovedFromToBeAskedWhen: t.Optional(t.Date()),
  Status: t.Optional(
    t.UnionEnum(
      [
        'Submitted',
        'Carded',
        'Unsaved',
        'ReadyForShuffle',
        'ToBeAsked',
        'ShuffleUnsuccessful',
        'Withdrawn',
        'Unstarred',
        'Draft',
        'ForReview',
        'Unasked',
        'Transferred',
      ],
      { default: undefined },
    ),
  ),
  TabledWhen: t.Optional(t.Date()),
  UIN: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const ApiResponseListPublishedOralQuestionSchema = t.Object({
  Errors: t.Optional(t.Array(t.String())),
  PagingInfo: t.Optional(PagingInfoSchema),
  Response: t.Optional(t.Array(PublishedOralQuestionSchema)),
  StatusCode: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  ),
  Success: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
})

export const PublishedWrittenQuestionSchema = t.Object({
  Answer: t.Optional(t.String()),
  AnsweredWhen: t.Optional(t.Date()),
  AnsweringBody: t.Optional(t.String()),
  AnsweringBodyId: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  AnsweringMinister: t.Optional(MemberForDateSchema),
  AnsweringMinisterId: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  AnsweringMinisterTitle: t.Optional(t.String()),
  AskingMember: t.Optional(MemberForDateSchema),
  AskingMemberId: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  DueForAnswer: t.Optional(t.Date()),
  Id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  QuestionText: t.Optional(t.String()),
  QuestionType: t.Optional(t.UnionEnum(['NamedDay', 'Ordinary'], { default: undefined })),
  TabledWhen: t.Optional(t.Date()),
  UIN: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
})

export const ApiResponseListPublishedWrittenQuestionSchema = t.Object({
  Errors: t.Optional(t.Array(t.String())),
  PagingInfo: t.Optional(PagingInfoSchema),
  Response: t.Optional(t.Array(PublishedWrittenQuestionSchema)),
  StatusCode: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  ),
  Success: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
})

export const ApiResponseObjectSchema = t.Object({
  Errors: t.Optional(t.Array(t.String())),
  PagingInfo: t.Optional(PagingInfoSchema),
  Response: t.Optional(t.Object({})),
  StatusCode: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  ),
  Success: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
})

export const PublishedEarlyDayMotionSponsorSchema = t.Object({
  CreatedWhen: t.Optional(t.Date()),
  Id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  IsWithdrawn: t.Optional(t.Boolean()),
  Member: t.Optional(MemberForDateSchema),
  MemberId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
  SponsoringOrder: t.Optional(
    t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  ),
  WithdrawnDate: t.Optional(t.Date()),
})

export const PublishedEarlyDayMotionDetailsSchema = t.Recursive((Self) =>
  t.Object({
    AmendmentSuffix: t.Optional(t.String()),
    AmendmentToMotionId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    Amendments: t.Optional(t.Array(Self)),
    DateTabled: t.Optional(t.Date()),
    Id: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    MemberId: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    MotionText: t.Optional(t.String()),
    PrayingAgainstNegativeStatutoryInstrumentId: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    PrimarySponsor: t.Optional(MemberForDateSchema),
    Sponsors: t.Optional(t.Array(PublishedEarlyDayMotionSponsorSchema)),
    SponsorsCount: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    Status: t.Optional(t.UnionEnum(['Published', 'Withdrawn'], { default: undefined })),
    StatusDate: t.Optional(t.Date()),
    StatutoryInstrumentNumber: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
    ),
    StatutoryInstrumentTitle: t.Optional(t.String()),
    StatutoryInstrumentYear: t.Optional(t.String()),
    Title: t.Optional(t.String()),
    UIN: t.Optional(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 })),
    UINWithAmendmentSuffix: t.Optional(t.String()),
  }),
)

export const ApiResponsePublishedEarlyDayMotionDetailsSchema = t.Object({
  Errors: t.Optional(t.Array(t.String())),
  PagingInfo: t.Optional(PagingInfoSchema),
  Response: t.Optional(PublishedEarlyDayMotionDetailsSchema),
  StatusCode: t.Optional(
    t.UnionEnum(
      [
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
      ],
      { default: undefined },
    ),
  ),
  Success: t.ReadonlyOptional(t.Boolean({ readOnly: true })),
})

export const PublishedEarlyDayMotionQueryParametersSchema = t.Object({
  CurrentStatusDateEnd: t.Optional(
    t.Date({
      description:
        'Early Day Motions where the current status has been set on or before the date provided. Date format YYYY-MM-DD.',
    }),
  ),
  CurrentStatusDateStart: t.Optional(
    t.Date({
      description:
        'Early Day Motions where the current status has been set on or after the date provided. Date format YYYY-MM-DD.',
    }),
  ),
  EdmIds: t.Optional(
    t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
      description: 'Early Day Motions with an ID in the list provided.',
    }),
  ),
  IncludeSponsoredByMember: t.Optional(
    t.Boolean({ description: 'Include Early Day Motions sponsored by Member specified' }),
  ),
  IsPrayer: t.Optional(
    t.Boolean({
      description: 'Early Day Motions which are a prayer against a Negative Statutory Instrument.',
    }),
  ),
  MemberId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Return Early Day Motions tabled by Member with ID provided.',
    }),
  ),
  OrderBy: t.Optional(
    t.UnionEnum(
      [
        'DateTabledAsc',
        'DateTabledDesc',
        'TitleAsc',
        'TitleDesc',
        'SignatureCountAsc',
        'SignatureCountDesc',
      ],
      {
        description:
          'Order results by date tabled, title or signature count. Default is date tabled.',
        default: undefined,
      },
    ),
  ),
  SearchTerm: t.Optional(
    t.String({
      description: 'Early Day Motions where the title includes the search term provided.',
    }),
  ),
  Skip: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The number of records to skip from the first, default is 0.',
    }),
  ),
  Statuses: t.Optional(
    t.Array(t.UnionEnum(['Published', 'Withdrawn'], { default: undefined }), {
      description: 'Early Day Motions where current status is in the selected list.',
    }),
  ),
  TabledEndDate: t.Optional(
    t.Date({
      description:
        'Early Day Motions where the date tabled is on or before the date provided. Date format YYYY-MM-DD.',
    }),
  ),
  TabledStartDate: t.Optional(
    t.Date({
      description:
        'Early Day Motions where the date tabled is on or after the date provided. Date format YYYY-MM-DD.',
    }),
  ),
  Take: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The number of records to return, default is 25, maximum is 100.',
    }),
  ),
  UINWithAmendmentSuffix: t.Optional(
    t.String({ description: 'Early Day Motions with an UINWithAmendmentSuffix provided.' }),
  ),
})

export const PublishedOralQuestionQueryParametersSchema = t.Object({
  AnsweringBodyIds: t.Optional(
    t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
      description:
        'Which answering body is to respond. A list of answering bodies can be found <a target="_blank" href="http://data.parliament.uk/membersdataplatform/services/mnis/referencedata/AnsweringBodies/">here</a>.',
    }),
  ),
  AnsweringDateEnd: t.Optional(
    t.Date({
      description:
        'Oral Questions where the answering date has been set on or before the date provided. Date format YYYY-MM-DD.',
    }),
  ),
  AnsweringDateStart: t.Optional(
    t.Date({
      description:
        'Oral Questions where the answering date has been set on or after the date provided. Date format YYYY-MM-DD.',
    }),
  ),
  AskingMemberIds: t.Optional(
    t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
      description:
        'The ID of the member asking the question. Lists of member IDs for each house are available <a href="http://data.parliament.uk/membersdataplatform/services/mnis/members/query/house=Commons" target="_blank">Commons</a> and <a href="http://data.parliament.uk/membersdataplatform/services/mnis/members/query/house=Lords" target="_blank">Lords</a>.',
    }),
  ),
  OralQuestionTimeId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description:
        'Oral Questions where the question is within the question time with the ID provided',
    }),
  ),
  QuestionType: t.Optional(
    t.UnionEnum(['Substantive', 'Topical'], {
      description:
        'Oral Questions where the question type is the selected type, substantive or topical.',
      default: undefined,
    }),
  ),
  Skip: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The number of records to skip from the first, default is 0.',
    }),
  ),
  Take: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The number of records to return, default is 25, maximum is 100.',
    }),
  ),
  UINs: t.Optional(
    t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
      description:
        'The UIN for the question - note that UINs reset at the start of each Parliamentary session.',
    }),
  ),
})

export const PublishedOralQuestionTimeQueryParametersSchema = t.Object({
  AnsweringBodyIds: t.Optional(
    t.Array(t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }), {
      description:
        'Which answering body is to respond. A list of answering bodies can be found <a target="_blank" href="http://data.parliament.uk/membersdataplatform/services/mnis/referencedata/AnsweringBodies/">here</a>.',
    }),
  ),
  AnsweringDateEnd: t.Optional(
    t.Date({
      description:
        'Oral Questions Time where the answering date has been set on or before the date provided. Date format YYYY-MM-DD.',
    }),
  ),
  AnsweringDateStart: t.Optional(
    t.Date({
      description:
        'Oral Questions Time where the answering date has been set on or after the date provided. Date format YYYY-MM-DD.',
    }),
  ),
  DeadlineDateEnd: t.Optional(
    t.Date({
      description:
        'Oral Questions Time where the deadline date has been set on or before the date provided. Date format YYYY-MM-DD.',
    }),
  ),
  DeadlineDateStart: t.Optional(
    t.Date({
      description:
        'Oral Questions Time where the deadline date has been set on or after the date provided. Date format YYYY-MM-DD.',
    }),
  ),
  OralQuestionTimeId: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Identifier of the OQT',
    }),
  ),
  Skip: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The number of records to skip from the first, default is 0.',
    }),
  ),
  Take: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'The number of records to return, default is 25, maximum is 100.',
    }),
  ),
})
