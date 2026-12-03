import { Type, type Static } from 'typebox'

export const StatusCountSchema = Type.Object(
  { Count: Type.Optional(Type.Integer()), StatusId: Type.Optional(Type.Integer()) },
  { ref: 'StatusCount' },
)

export type StatusCount = Static<typeof StatusCountSchema>

export const PagingInfoSchema = Type.Object(
  {
    GlobalStatusCounts: Type.Optional(Type.Array(StatusCountSchema)),
    GlobalTotal: Type.Optional(Type.Integer()),
    Skip: Type.Optional(Type.Integer()),
    StatusCounts: Type.Optional(Type.Array(StatusCountSchema)),
    Take: Type.Optional(Type.Integer()),
    Total: Type.Optional(Type.Integer()),
  },
  { ref: 'PagingInfo' },
)

export type PagingInfo = Static<typeof PagingInfoSchema>

export const MemberForDateSchema = Type.Object(
  {
    Constituency: Type.Optional(Type.String()),
    ListAs: Type.Optional(Type.String()),
    MnisId: Type.Optional(Type.Integer()),
    Name: Type.Optional(Type.String()),
    Party: Type.Optional(Type.String()),
    PartyColour: Type.Optional(Type.String()),
    PartyId: Type.Optional(Type.Integer()),
    PhotoUrl: Type.Optional(Type.String({ readOnly: true })),
    PimsId: Type.Optional(Type.Integer()),
    Status: Type.Optional(Type.String()),
  },
  { ref: 'MemberForDate' },
)

export type MemberForDate = Static<typeof MemberForDateSchema>

export const PublishedEarlyDayMotionSchema = Type.Object(
  {
    AmendmentSuffix: Type.Optional(Type.String()),
    AmendmentToMotionId: Type.Optional(Type.Integer()),
    DateTabled: Type.Optional(Type.String({ format: 'date-time' })),
    Id: Type.Optional(Type.Integer()),
    MemberId: Type.Optional(Type.Integer()),
    MotionText: Type.Optional(Type.String()),
    PrayingAgainstNegativeStatutoryInstrumentId: Type.Optional(Type.Integer()),
    PrimarySponsor: Type.Optional(MemberForDateSchema),
    SponsorsCount: Type.Optional(Type.Integer()),
    Status: Type.Optional(Type.Union([Type.Literal('Published'), Type.Literal('Withdrawn')])),
    StatusDate: Type.Optional(Type.String({ format: 'date-time' })),
    StatutoryInstrumentNumber: Type.Optional(Type.Integer()),
    StatutoryInstrumentTitle: Type.Optional(Type.String()),
    StatutoryInstrumentYear: Type.Optional(Type.String()),
    Title: Type.Optional(Type.String()),
    UIN: Type.Optional(Type.Integer()),
    UINWithAmendmentSuffix: Type.Optional(Type.String()),
  },
  { ref: 'PublishedEarlyDayMotion' },
)

export type PublishedEarlyDayMotion = Static<typeof PublishedEarlyDayMotionSchema>

export const ApiResponseListPublishedEarlyDayMotionSchema = Type.Object(
  {
    Errors: Type.Optional(Type.Array(Type.String())),
    PagingInfo: Type.Optional(PagingInfoSchema),
    Response: Type.Optional(Type.Array(PublishedEarlyDayMotionSchema)),
    StatusCode: Type.Optional(
      Type.Union([
        Type.Literal('Continue'),
        Type.Literal('SwitchingProtocols'),
        Type.Literal('OK'),
        Type.Literal('Created'),
        Type.Literal('Accepted'),
        Type.Literal('NonAuthoritativeInformation'),
        Type.Literal('NoContent'),
        Type.Literal('ResetContent'),
        Type.Literal('PartialContent'),
        Type.Literal('MultipleChoices'),
        Type.Literal('Ambiguous'),
        Type.Literal('MovedPermanently'),
        Type.Literal('Moved'),
        Type.Literal('Found'),
        Type.Literal('Redirect'),
        Type.Literal('SeeOther'),
        Type.Literal('RedirectMethod'),
        Type.Literal('NotModified'),
        Type.Literal('UseProxy'),
        Type.Literal('Unused'),
        Type.Literal('TemporaryRedirect'),
        Type.Literal('RedirectKeepVerb'),
        Type.Literal('BadRequest'),
        Type.Literal('Unauthorized'),
        Type.Literal('PaymentRequired'),
        Type.Literal('Forbidden'),
        Type.Literal('NotFound'),
        Type.Literal('MethodNotAllowed'),
        Type.Literal('NotAcceptable'),
        Type.Literal('ProxyAuthenticationRequired'),
        Type.Literal('RequestTimeout'),
        Type.Literal('Conflict'),
        Type.Literal('Gone'),
        Type.Literal('LengthRequired'),
        Type.Literal('PreconditionFailed'),
        Type.Literal('RequestEntityTooLarge'),
        Type.Literal('RequestUriTooLong'),
        Type.Literal('UnsupportedMediaType'),
        Type.Literal('RequestedRangeNotSatisfiable'),
        Type.Literal('ExpectationFailed'),
        Type.Literal('UpgradeRequired'),
        Type.Literal('InternalServerError'),
        Type.Literal('NotImplemented'),
        Type.Literal('BadGateway'),
        Type.Literal('ServiceUnavailable'),
        Type.Literal('GatewayTimeout'),
        Type.Literal('HttpVersionNotSupported'),
      ]),
    ),
    Success: Type.Optional(Type.Boolean({ readOnly: true })),
  },
  { ref: 'ApiResponse_List_PublishedEarlyDayMotion_' },
)

export type ApiResponseListPublishedEarlyDayMotion = Static<
  typeof ApiResponseListPublishedEarlyDayMotionSchema
>

export const PublishedOralQuestionTimeSchema = Type.Object(
  {
    AnsweringBodyNames: Type.Optional(Type.String({ readOnly: true })),
    AnsweringMinisterTitles: Type.Optional(Type.String({ readOnly: true })),
    AnsweringWhen: Type.Optional(Type.String({ format: 'date-time' })),
    DeadlineWhen: Type.Optional(Type.String({ format: 'date-time' })),
    Id: Type.Optional(Type.Integer()),
    SubstantiveTime: Type.Optional(Type.String()),
    TopicalTime: Type.Optional(Type.String()),
  },
  { ref: 'PublishedOralQuestionTime' },
)

export type PublishedOralQuestionTime = Static<typeof PublishedOralQuestionTimeSchema>

export const ApiResponseListPublishedOralQuestionTimeSchema = Type.Object(
  {
    Errors: Type.Optional(Type.Array(Type.String())),
    PagingInfo: Type.Optional(PagingInfoSchema),
    Response: Type.Optional(Type.Array(PublishedOralQuestionTimeSchema)),
    StatusCode: Type.Optional(
      Type.Union([
        Type.Literal('Continue'),
        Type.Literal('SwitchingProtocols'),
        Type.Literal('OK'),
        Type.Literal('Created'),
        Type.Literal('Accepted'),
        Type.Literal('NonAuthoritativeInformation'),
        Type.Literal('NoContent'),
        Type.Literal('ResetContent'),
        Type.Literal('PartialContent'),
        Type.Literal('MultipleChoices'),
        Type.Literal('Ambiguous'),
        Type.Literal('MovedPermanently'),
        Type.Literal('Moved'),
        Type.Literal('Found'),
        Type.Literal('Redirect'),
        Type.Literal('SeeOther'),
        Type.Literal('RedirectMethod'),
        Type.Literal('NotModified'),
        Type.Literal('UseProxy'),
        Type.Literal('Unused'),
        Type.Literal('TemporaryRedirect'),
        Type.Literal('RedirectKeepVerb'),
        Type.Literal('BadRequest'),
        Type.Literal('Unauthorized'),
        Type.Literal('PaymentRequired'),
        Type.Literal('Forbidden'),
        Type.Literal('NotFound'),
        Type.Literal('MethodNotAllowed'),
        Type.Literal('NotAcceptable'),
        Type.Literal('ProxyAuthenticationRequired'),
        Type.Literal('RequestTimeout'),
        Type.Literal('Conflict'),
        Type.Literal('Gone'),
        Type.Literal('LengthRequired'),
        Type.Literal('PreconditionFailed'),
        Type.Literal('RequestEntityTooLarge'),
        Type.Literal('RequestUriTooLong'),
        Type.Literal('UnsupportedMediaType'),
        Type.Literal('RequestedRangeNotSatisfiable'),
        Type.Literal('ExpectationFailed'),
        Type.Literal('UpgradeRequired'),
        Type.Literal('InternalServerError'),
        Type.Literal('NotImplemented'),
        Type.Literal('BadGateway'),
        Type.Literal('ServiceUnavailable'),
        Type.Literal('GatewayTimeout'),
        Type.Literal('HttpVersionNotSupported'),
      ]),
    ),
    Success: Type.Optional(Type.Boolean({ readOnly: true })),
  },
  { ref: 'ApiResponse_List_PublishedOralQuestionTime_' },
)

export type ApiResponseListPublishedOralQuestionTime = Static<
  typeof ApiResponseListPublishedOralQuestionTimeSchema
>

export const PublishedOralQuestionSchema = Type.Object(
  {
    AnsweringBody: Type.Optional(Type.String()),
    AnsweringBodyId: Type.Optional(Type.Integer()),
    AnsweringMinister: Type.Optional(MemberForDateSchema),
    AnsweringMinisterId: Type.Optional(Type.Integer()),
    AnsweringMinisterTitle: Type.Optional(Type.String()),
    AnsweringWhen: Type.Optional(Type.String({ format: 'date-time' })),
    AskingMember: Type.Optional(MemberForDateSchema),
    AskingMemberId: Type.Optional(Type.Integer()),
    DeclarableInterestDetail: Type.Optional(Type.String()),
    HansardLink: Type.Optional(Type.String()),
    Id: Type.Optional(Type.Integer()),
    Number: Type.Optional(Type.Integer()),
    QuestionText: Type.Optional(Type.String()),
    QuestionType: Type.Optional(Type.Union([Type.Literal('Substantive'), Type.Literal('Topical')])),
    RemovedFromToBeAskedWhen: Type.Optional(Type.String({ format: 'date-time' })),
    Status: Type.Optional(
      Type.Union([
        Type.Literal('Submitted'),
        Type.Literal('Carded'),
        Type.Literal('Unsaved'),
        Type.Literal('ReadyForShuffle'),
        Type.Literal('ToBeAsked'),
        Type.Literal('ShuffleUnsuccessful'),
        Type.Literal('Withdrawn'),
        Type.Literal('Unstarred'),
        Type.Literal('Draft'),
        Type.Literal('ForReview'),
        Type.Literal('Unasked'),
        Type.Literal('Transferred'),
      ]),
    ),
    TabledWhen: Type.Optional(Type.String({ format: 'date-time' })),
    UIN: Type.Optional(Type.Integer()),
  },
  { ref: 'PublishedOralQuestion' },
)

export type PublishedOralQuestion = Static<typeof PublishedOralQuestionSchema>

export const ApiResponseListPublishedOralQuestionSchema = Type.Object(
  {
    Errors: Type.Optional(Type.Array(Type.String())),
    PagingInfo: Type.Optional(PagingInfoSchema),
    Response: Type.Optional(Type.Array(PublishedOralQuestionSchema)),
    StatusCode: Type.Optional(
      Type.Union([
        Type.Literal('Continue'),
        Type.Literal('SwitchingProtocols'),
        Type.Literal('OK'),
        Type.Literal('Created'),
        Type.Literal('Accepted'),
        Type.Literal('NonAuthoritativeInformation'),
        Type.Literal('NoContent'),
        Type.Literal('ResetContent'),
        Type.Literal('PartialContent'),
        Type.Literal('MultipleChoices'),
        Type.Literal('Ambiguous'),
        Type.Literal('MovedPermanently'),
        Type.Literal('Moved'),
        Type.Literal('Found'),
        Type.Literal('Redirect'),
        Type.Literal('SeeOther'),
        Type.Literal('RedirectMethod'),
        Type.Literal('NotModified'),
        Type.Literal('UseProxy'),
        Type.Literal('Unused'),
        Type.Literal('TemporaryRedirect'),
        Type.Literal('RedirectKeepVerb'),
        Type.Literal('BadRequest'),
        Type.Literal('Unauthorized'),
        Type.Literal('PaymentRequired'),
        Type.Literal('Forbidden'),
        Type.Literal('NotFound'),
        Type.Literal('MethodNotAllowed'),
        Type.Literal('NotAcceptable'),
        Type.Literal('ProxyAuthenticationRequired'),
        Type.Literal('RequestTimeout'),
        Type.Literal('Conflict'),
        Type.Literal('Gone'),
        Type.Literal('LengthRequired'),
        Type.Literal('PreconditionFailed'),
        Type.Literal('RequestEntityTooLarge'),
        Type.Literal('RequestUriTooLong'),
        Type.Literal('UnsupportedMediaType'),
        Type.Literal('RequestedRangeNotSatisfiable'),
        Type.Literal('ExpectationFailed'),
        Type.Literal('UpgradeRequired'),
        Type.Literal('InternalServerError'),
        Type.Literal('NotImplemented'),
        Type.Literal('BadGateway'),
        Type.Literal('ServiceUnavailable'),
        Type.Literal('GatewayTimeout'),
        Type.Literal('HttpVersionNotSupported'),
      ]),
    ),
    Success: Type.Optional(Type.Boolean({ readOnly: true })),
  },
  { ref: 'ApiResponse_List_PublishedOralQuestion_' },
)

export type ApiResponseListPublishedOralQuestion = Static<
  typeof ApiResponseListPublishedOralQuestionSchema
>

export const PublishedWrittenQuestionSchema = Type.Object(
  {
    Answer: Type.Optional(Type.String()),
    AnsweredWhen: Type.Optional(Type.String({ format: 'date-time' })),
    AnsweringBody: Type.Optional(Type.String()),
    AnsweringBodyId: Type.Optional(Type.Integer()),
    AnsweringMinister: Type.Optional(MemberForDateSchema),
    AnsweringMinisterId: Type.Optional(Type.Integer()),
    AnsweringMinisterTitle: Type.Optional(Type.String()),
    AskingMember: Type.Optional(MemberForDateSchema),
    AskingMemberId: Type.Optional(Type.Integer()),
    DueForAnswer: Type.Optional(Type.String({ format: 'date-time' })),
    Id: Type.Optional(Type.Integer()),
    QuestionText: Type.Optional(Type.String()),
    QuestionType: Type.Optional(Type.Union([Type.Literal('NamedDay'), Type.Literal('Ordinary')])),
    TabledWhen: Type.Optional(Type.String({ format: 'date-time' })),
    UIN: Type.Optional(Type.Integer()),
  },
  { ref: 'PublishedWrittenQuestion' },
)

export type PublishedWrittenQuestion = Static<typeof PublishedWrittenQuestionSchema>

export const ApiResponseListPublishedWrittenQuestionSchema = Type.Object(
  {
    Errors: Type.Optional(Type.Array(Type.String())),
    PagingInfo: Type.Optional(PagingInfoSchema),
    Response: Type.Optional(Type.Array(PublishedWrittenQuestionSchema)),
    StatusCode: Type.Optional(
      Type.Union([
        Type.Literal('Continue'),
        Type.Literal('SwitchingProtocols'),
        Type.Literal('OK'),
        Type.Literal('Created'),
        Type.Literal('Accepted'),
        Type.Literal('NonAuthoritativeInformation'),
        Type.Literal('NoContent'),
        Type.Literal('ResetContent'),
        Type.Literal('PartialContent'),
        Type.Literal('MultipleChoices'),
        Type.Literal('Ambiguous'),
        Type.Literal('MovedPermanently'),
        Type.Literal('Moved'),
        Type.Literal('Found'),
        Type.Literal('Redirect'),
        Type.Literal('SeeOther'),
        Type.Literal('RedirectMethod'),
        Type.Literal('NotModified'),
        Type.Literal('UseProxy'),
        Type.Literal('Unused'),
        Type.Literal('TemporaryRedirect'),
        Type.Literal('RedirectKeepVerb'),
        Type.Literal('BadRequest'),
        Type.Literal('Unauthorized'),
        Type.Literal('PaymentRequired'),
        Type.Literal('Forbidden'),
        Type.Literal('NotFound'),
        Type.Literal('MethodNotAllowed'),
        Type.Literal('NotAcceptable'),
        Type.Literal('ProxyAuthenticationRequired'),
        Type.Literal('RequestTimeout'),
        Type.Literal('Conflict'),
        Type.Literal('Gone'),
        Type.Literal('LengthRequired'),
        Type.Literal('PreconditionFailed'),
        Type.Literal('RequestEntityTooLarge'),
        Type.Literal('RequestUriTooLong'),
        Type.Literal('UnsupportedMediaType'),
        Type.Literal('RequestedRangeNotSatisfiable'),
        Type.Literal('ExpectationFailed'),
        Type.Literal('UpgradeRequired'),
        Type.Literal('InternalServerError'),
        Type.Literal('NotImplemented'),
        Type.Literal('BadGateway'),
        Type.Literal('ServiceUnavailable'),
        Type.Literal('GatewayTimeout'),
        Type.Literal('HttpVersionNotSupported'),
      ]),
    ),
    Success: Type.Optional(Type.Boolean({ readOnly: true })),
  },
  { ref: 'ApiResponse_List_PublishedWrittenQuestion_' },
)

export type ApiResponseListPublishedWrittenQuestion = Static<
  typeof ApiResponseListPublishedWrittenQuestionSchema
>

export const ApiResponseObjectSchema = Type.Object(
  {
    Errors: Type.Optional(Type.Array(Type.String())),
    PagingInfo: Type.Optional(PagingInfoSchema),
    Response: Type.Optional(Type.Object({})),
    StatusCode: Type.Optional(
      Type.Union([
        Type.Literal('Continue'),
        Type.Literal('SwitchingProtocols'),
        Type.Literal('OK'),
        Type.Literal('Created'),
        Type.Literal('Accepted'),
        Type.Literal('NonAuthoritativeInformation'),
        Type.Literal('NoContent'),
        Type.Literal('ResetContent'),
        Type.Literal('PartialContent'),
        Type.Literal('MultipleChoices'),
        Type.Literal('Ambiguous'),
        Type.Literal('MovedPermanently'),
        Type.Literal('Moved'),
        Type.Literal('Found'),
        Type.Literal('Redirect'),
        Type.Literal('SeeOther'),
        Type.Literal('RedirectMethod'),
        Type.Literal('NotModified'),
        Type.Literal('UseProxy'),
        Type.Literal('Unused'),
        Type.Literal('TemporaryRedirect'),
        Type.Literal('RedirectKeepVerb'),
        Type.Literal('BadRequest'),
        Type.Literal('Unauthorized'),
        Type.Literal('PaymentRequired'),
        Type.Literal('Forbidden'),
        Type.Literal('NotFound'),
        Type.Literal('MethodNotAllowed'),
        Type.Literal('NotAcceptable'),
        Type.Literal('ProxyAuthenticationRequired'),
        Type.Literal('RequestTimeout'),
        Type.Literal('Conflict'),
        Type.Literal('Gone'),
        Type.Literal('LengthRequired'),
        Type.Literal('PreconditionFailed'),
        Type.Literal('RequestEntityTooLarge'),
        Type.Literal('RequestUriTooLong'),
        Type.Literal('UnsupportedMediaType'),
        Type.Literal('RequestedRangeNotSatisfiable'),
        Type.Literal('ExpectationFailed'),
        Type.Literal('UpgradeRequired'),
        Type.Literal('InternalServerError'),
        Type.Literal('NotImplemented'),
        Type.Literal('BadGateway'),
        Type.Literal('ServiceUnavailable'),
        Type.Literal('GatewayTimeout'),
        Type.Literal('HttpVersionNotSupported'),
      ]),
    ),
    Success: Type.Optional(Type.Boolean({ readOnly: true })),
  },
  { ref: 'ApiResponse_Object_' },
)

export type ApiResponseObject = Static<typeof ApiResponseObjectSchema>

export const PublishedEarlyDayMotionSponsorSchema = Type.Object(
  {
    CreatedWhen: Type.Optional(Type.String({ format: 'date-time' })),
    Id: Type.Optional(Type.Integer()),
    IsWithdrawn: Type.Optional(Type.Boolean()),
    Member: Type.Optional(MemberForDateSchema),
    MemberId: Type.Optional(Type.Integer()),
    SponsoringOrder: Type.Optional(Type.Integer()),
    WithdrawnDate: Type.Optional(Type.String({ format: 'date-time' })),
  },
  { ref: 'PublishedEarlyDayMotionSponsor' },
)

export type PublishedEarlyDayMotionSponsor = Static<typeof PublishedEarlyDayMotionSponsorSchema>

export const PublishedEarlyDayMotionDetailsSchema = Type.Cyclic(
  {
    PublishedEarlyDayMotionDetailsSchema: Type.Object({
      AmendmentSuffix: Type.Optional(Type.String()),
      AmendmentToMotionId: Type.Optional(Type.Integer()),
      Amendments: Type.Optional(Type.Array(Type.Ref('PublishedEarlyDayMotionDetailsSchema'))),
      DateTabled: Type.Optional(Type.String({ format: 'date-time' })),
      Id: Type.Optional(Type.Integer()),
      MemberId: Type.Optional(Type.Integer()),
      MotionText: Type.Optional(Type.String()),
      PrayingAgainstNegativeStatutoryInstrumentId: Type.Optional(Type.Integer()),
      PrimarySponsor: Type.Optional(MemberForDateSchema),
      Sponsors: Type.Optional(Type.Array(PublishedEarlyDayMotionSponsorSchema)),
      SponsorsCount: Type.Optional(Type.Integer()),
      Status: Type.Optional(Type.Union([Type.Literal('Published'), Type.Literal('Withdrawn')])),
      StatusDate: Type.Optional(Type.String({ format: 'date-time' })),
      StatutoryInstrumentNumber: Type.Optional(Type.Integer()),
      StatutoryInstrumentTitle: Type.Optional(Type.String()),
      StatutoryInstrumentYear: Type.Optional(Type.String()),
      Title: Type.Optional(Type.String()),
      UIN: Type.Optional(Type.Integer()),
      UINWithAmendmentSuffix: Type.Optional(Type.String()),
    }),
  },
  'PublishedEarlyDayMotionDetailsSchema',
  { ref: 'PublishedEarlyDayMotionDetails' },
)

export type PublishedEarlyDayMotionDetails = Static<typeof PublishedEarlyDayMotionDetailsSchema>

export const ApiResponsePublishedEarlyDayMotionDetailsSchema = Type.Object(
  {
    Errors: Type.Optional(Type.Array(Type.String())),
    PagingInfo: Type.Optional(PagingInfoSchema),
    Response: Type.Optional(PublishedEarlyDayMotionDetailsSchema),
    StatusCode: Type.Optional(
      Type.Union([
        Type.Literal('Continue'),
        Type.Literal('SwitchingProtocols'),
        Type.Literal('OK'),
        Type.Literal('Created'),
        Type.Literal('Accepted'),
        Type.Literal('NonAuthoritativeInformation'),
        Type.Literal('NoContent'),
        Type.Literal('ResetContent'),
        Type.Literal('PartialContent'),
        Type.Literal('MultipleChoices'),
        Type.Literal('Ambiguous'),
        Type.Literal('MovedPermanently'),
        Type.Literal('Moved'),
        Type.Literal('Found'),
        Type.Literal('Redirect'),
        Type.Literal('SeeOther'),
        Type.Literal('RedirectMethod'),
        Type.Literal('NotModified'),
        Type.Literal('UseProxy'),
        Type.Literal('Unused'),
        Type.Literal('TemporaryRedirect'),
        Type.Literal('RedirectKeepVerb'),
        Type.Literal('BadRequest'),
        Type.Literal('Unauthorized'),
        Type.Literal('PaymentRequired'),
        Type.Literal('Forbidden'),
        Type.Literal('NotFound'),
        Type.Literal('MethodNotAllowed'),
        Type.Literal('NotAcceptable'),
        Type.Literal('ProxyAuthenticationRequired'),
        Type.Literal('RequestTimeout'),
        Type.Literal('Conflict'),
        Type.Literal('Gone'),
        Type.Literal('LengthRequired'),
        Type.Literal('PreconditionFailed'),
        Type.Literal('RequestEntityTooLarge'),
        Type.Literal('RequestUriTooLong'),
        Type.Literal('UnsupportedMediaType'),
        Type.Literal('RequestedRangeNotSatisfiable'),
        Type.Literal('ExpectationFailed'),
        Type.Literal('UpgradeRequired'),
        Type.Literal('InternalServerError'),
        Type.Literal('NotImplemented'),
        Type.Literal('BadGateway'),
        Type.Literal('ServiceUnavailable'),
        Type.Literal('GatewayTimeout'),
        Type.Literal('HttpVersionNotSupported'),
      ]),
    ),
    Success: Type.Optional(Type.Boolean({ readOnly: true })),
  },
  { ref: 'ApiResponse_PublishedEarlyDayMotionDetails_' },
)

export type ApiResponsePublishedEarlyDayMotionDetails = Static<
  typeof ApiResponsePublishedEarlyDayMotionDetailsSchema
>

export const PublishedEarlyDayMotionQueryParametersSchema = Type.Object(
  {
    CurrentStatusDateEnd: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Early Day Motions where the current status has been set on or before the date provided. Date format YYYY-MM-DD.',
      }),
    ),
    CurrentStatusDateStart: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Early Day Motions where the current status has been set on or after the date provided. Date format YYYY-MM-DD.',
      }),
    ),
    EdmIds: Type.Optional(
      Type.Array(Type.Integer(), {
        description: 'Early Day Motions with an ID in the list provided.',
      }),
    ),
    IncludeSponsoredByMember: Type.Optional(
      Type.Boolean({ description: 'Include Early Day Motions sponsored by Member specified' }),
    ),
    IsPrayer: Type.Optional(
      Type.Boolean({
        description:
          'Early Day Motions which are a prayer against a Negative Statutory Instrument.',
      }),
    ),
    MemberId: Type.Optional(
      Type.Integer({ description: 'Return Early Day Motions tabled by Member with ID provided.' }),
    ),
    OrderBy: Type.Optional(
      Type.Union(
        [
          Type.Literal('DateTabledAsc'),
          Type.Literal('DateTabledDesc'),
          Type.Literal('TitleAsc'),
          Type.Literal('TitleDesc'),
          Type.Literal('SignatureCountAsc'),
          Type.Literal('SignatureCountDesc'),
        ],
        {
          description:
            'Order results by date tabled, title or signature count. Default is date tabled.',
        },
      ),
    ),
    SearchTerm: Type.Optional(
      Type.String({
        description: 'Early Day Motions where the title includes the search term provided.',
      }),
    ),
    Skip: Type.Optional(
      Type.Integer({ description: 'The number of records to skip from the first, default is 0.' }),
    ),
    Statuses: Type.Optional(
      Type.Array(Type.Union([Type.Literal('Published'), Type.Literal('Withdrawn')]), {
        description: 'Early Day Motions where current status is in the selected list.',
      }),
    ),
    TabledEndDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Early Day Motions where the date tabled is on or before the date provided. Date format YYYY-MM-DD.',
      }),
    ),
    TabledStartDate: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Early Day Motions where the date tabled is on or after the date provided. Date format YYYY-MM-DD.',
      }),
    ),
    Take: Type.Optional(
      Type.Integer({
        description: 'The number of records to return, default is 25, maximum is 100.',
      }),
    ),
    UINWithAmendmentSuffix: Type.Optional(
      Type.String({ description: 'Early Day Motions with an UINWithAmendmentSuffix provided.' }),
    ),
  },
  { ref: 'PublishedEarlyDayMotionQueryParameters' },
)

export type PublishedEarlyDayMotionQueryParameters = Static<
  typeof PublishedEarlyDayMotionQueryParametersSchema
>

export const PublishedOralQuestionQueryParametersSchema = Type.Object(
  {
    AnsweringBodyIds: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'Which answering body is to respond. A list of answering bodies can be found <a target="_blank" href="http://data.parliament.uk/membersdataplatform/services/mnis/referencedata/AnsweringBodies/">here</a>.',
      }),
    ),
    AnsweringDateEnd: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Oral Questions where the answering date has been set on or before the date provided. Date format YYYY-MM-DD.',
      }),
    ),
    AnsweringDateStart: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Oral Questions where the answering date has been set on or after the date provided. Date format YYYY-MM-DD.',
      }),
    ),
    AskingMemberIds: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'The ID of the member asking the question. Lists of member IDs for each house are available <a href="http://data.parliament.uk/membersdataplatform/services/mnis/members/query/house=Commons" target="_blank">Commons</a> and <a href="http://data.parliament.uk/membersdataplatform/services/mnis/members/query/house=Lords" target="_blank">Lords</a>.',
      }),
    ),
    OralQuestionTimeId: Type.Optional(
      Type.Integer({
        description:
          'Oral Questions where the question is within the question time with the ID provided',
      }),
    ),
    QuestionType: Type.Optional(
      Type.Union([Type.Literal('Substantive'), Type.Literal('Topical')], {
        description:
          'Oral Questions where the question type is the selected type, substantive or topical.',
      }),
    ),
    Skip: Type.Optional(
      Type.Integer({ description: 'The number of records to skip from the first, default is 0.' }),
    ),
    Take: Type.Optional(
      Type.Integer({
        description: 'The number of records to return, default is 25, maximum is 100.',
      }),
    ),
    UINs: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'The UIN for the question - note that UINs reset at the start of each Parliamentary session.',
      }),
    ),
  },
  { ref: 'PublishedOralQuestionQueryParameters' },
)

export type PublishedOralQuestionQueryParameters = Static<
  typeof PublishedOralQuestionQueryParametersSchema
>

export const PublishedOralQuestionTimeQueryParametersSchema = Type.Object(
  {
    AnsweringBodyIds: Type.Optional(
      Type.Array(Type.Integer(), {
        description:
          'Which answering body is to respond. A list of answering bodies can be found <a target="_blank" href="http://data.parliament.uk/membersdataplatform/services/mnis/referencedata/AnsweringBodies/">here</a>.',
      }),
    ),
    AnsweringDateEnd: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Oral Questions Time where the answering date has been set on or before the date provided. Date format YYYY-MM-DD.',
      }),
    ),
    AnsweringDateStart: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Oral Questions Time where the answering date has been set on or after the date provided. Date format YYYY-MM-DD.',
      }),
    ),
    DeadlineDateEnd: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Oral Questions Time where the deadline date has been set on or before the date provided. Date format YYYY-MM-DD.',
      }),
    ),
    DeadlineDateStart: Type.Optional(
      Type.String({
        format: 'date-time',
        description:
          'Oral Questions Time where the deadline date has been set on or after the date provided. Date format YYYY-MM-DD.',
      }),
    ),
    OralQuestionTimeId: Type.Optional(Type.Integer({ description: 'Identifier of the OQT' })),
    Skip: Type.Optional(
      Type.Integer({ description: 'The number of records to skip from the first, default is 0.' }),
    ),
    Take: Type.Optional(
      Type.Integer({
        description: 'The number of records to return, default is 25, maximum is 100.',
      }),
    ),
  },
  { ref: 'PublishedOralQuestionTimeQueryParameters' },
)

export type PublishedOralQuestionTimeQueryParameters = Static<
  typeof PublishedOralQuestionTimeQueryParametersSchema
>
