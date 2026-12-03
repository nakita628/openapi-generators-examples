import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ComparatorsSchema = v.picklist([
  'LessThan',
  'LessThanOrEqualTo',
  'EqualTo',
  'GreaterThanOrEqualTo',
  'GreaterThan',
])

export type Comparators = v.InferOutput<typeof ComparatorsSchema>

export const PartyVoteResultViewModelSchema = v.partial(
  v.strictObject({
    partyName: v.nullable(v.string()),
    voteCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  }),
)

export type PartyVoteResultViewModel = v.InferOutput<typeof PartyVoteResultViewModelSchema>

export const DivisionGroupByPartyViewModelSchema = v.partial(
  v.strictObject({
    content: v.nullable(v.array(PartyVoteResultViewModelSchema)),
    contentCount: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ readOnly: true }),
    ),
    date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    divisionId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    notContent: v.nullable(v.array(PartyVoteResultViewModelSchema)),
    notContentCount: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.metadata({ readOnly: true }),
    ),
    number: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    title: v.nullable(v.string()),
  }),
)

export type DivisionGroupByPartyViewModel = v.InferOutput<
  typeof DivisionGroupByPartyViewModelSchema
>

export const MemberViewModelSchema = v.partial(
  v.strictObject({
    listAs: v.nullable(v.string()),
    memberFrom: v.nullable(v.string()),
    memberId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    name: v.nullable(v.string()),
    party: v.nullable(v.string()),
    partyAbbreviation: v.nullable(v.string()),
    partyColour: v.nullable(v.string()),
    partyIsMainParty: v.boolean(),
  }),
)

export type MemberViewModel = v.InferOutput<typeof MemberViewModelSchema>

export const DivisionViewModelSchema = v.partial(
  v.strictObject({
    amendmentMotionNotes: v.nullable(v.string()),
    authoritativeContentCount: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Authoritative content count is the official count. This is the teller content count when tellers are present, but member content count when there are no tellers.',
      ),
    ),
    authoritativeNotContentCount: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Authoritative not content count is the official count. This is the teller not content count when tellers are present, but member not content count when there are no tellers.',
      ),
    ),
    contentTellers: v.nullable(v.array(MemberViewModelSchema)),
    contents: v.nullable(v.array(MemberViewModelSchema)),
    date: v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    divisionHadTellers: v.pipe(
      v.boolean(),
      v.description('Whether the division had tellers or not'),
    ),
    divisionId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    divisionWasExclusivelyRemote: v.boolean(),
    isGovernmentContent: v.boolean(),
    isGovernmentWin: v.nullable(v.boolean()),
    isHouse: v.nullable(v.boolean()),
    isWhipped: v.boolean(),
    memberContentCount: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Member content count is the total tally of all members that voted content'),
    ),
    memberNotContentCount: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description(
        'Member not content count is the total tally of all members that voted not content',
      ),
    ),
    notContentTellers: v.nullable(v.array(MemberViewModelSchema)),
    notContents: v.nullable(v.array(MemberViewModelSchema)),
    notes: v.nullable(v.string()),
    number: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    remoteVotingEnd: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    remoteVotingStart: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    sponsoringMemberId: v.nullable(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    ),
    tellerContentCount: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Content count is count recorded by the tellers'),
    ),
    tellerNotContentCount: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Not Content count recorded by the tellers'),
    ),
    title: v.nullable(v.string()),
  }),
)

export type DivisionViewModel = v.InferOutput<typeof DivisionViewModelSchema>

export const MemberVotingRecordViewModelSchema = v.partial(
  v.strictObject({
    memberId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    memberWasContent: v.boolean(),
    memberWasTeller: v.boolean(),
    publishedDivision: DivisionViewModelSchema,
  }),
)

export type MemberVotingRecordViewModel = v.InferOutput<typeof MemberVotingRecordViewModelSchema>

export const getDataDivisionsGroupedbypartyHandler = defineHandler({
  query: v.partial(
    v.object({
      SearchTerm: v.pipe(
        v.nullable(v.string()),
        v.description('Divisions containing search term within title or number'),
      ),
      MemberId: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        ),
        v.description('Divisions returning Member with Member ID voting records'),
      ),
      IncludeWhenMemberWasTeller: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        ),
        v.description('Divisions where member was a teller as well as if they actually voted'),
      ),
      StartDate: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'Divisions where division date in one or after date provided. Date format is yyyy-MM-dd',
        ),
      ),
      EndDate: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'Divisions where division date in one or before date provided. Date format is yyyy-MM-dd',
        ),
      ),
      DivisionNumber: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        ),
        v.description(
          'Division Number - as specified by the House, unique within a session. This is different to the division id which uniquely identifies a division in this system and is passed to the GET division endpoint',
        ),
      ),
      'TotalVotesCast.Comparator': ComparatorsSchema,
      'TotalVotesCast.ValueToCompare': v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('value to compare to with the operator provided'),
      ),
      'Majority.Comparator': ComparatorsSchema,
      'Majority.ValueToCompare': v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('value to compare to with the operator provided'),
      ),
    }),
  ),
  response: DivisionGroupByPartyViewModelSchema,
})

export const getDataDivisionsMembervotingHandler = defineHandler({
  query: v.object({
    MemberId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(2147483647),
      ),
      v.description('Id number of a Member whose voting records are to be returned'),
    ),
    SearchTerm: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Divisions containing search term within title or number'),
      ),
    ),
    IncludeWhenMemberWasTeller: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        ),
        v.description('Divisions where member was a teller as well as if they actually voted'),
      ),
    ),
    StartDate: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'Divisions where division date in one or after date provided. Date format is yyyy-MM-dd',
        ),
      ),
    ),
    EndDate: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'Divisions where division date in one or before date provided. Date format is yyyy-MM-dd',
        ),
      ),
    ),
    DivisionNumber: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        ),
        v.description(
          'Division Number - as specified by the House, unique within a session. This is different to the division id which uniquely identifies a division in this system and is passed to the GET division endpoint',
        ),
      ),
    ),
    'TotalVotesCast.Comparator': v.optional(ComparatorsSchema),
    'TotalVotesCast.ValueToCompare': v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('value to compare to with the operator provided'),
      ),
    ),
    'Majority.Comparator': v.optional(ComparatorsSchema),
    'Majority.ValueToCompare': v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('value to compare to with the operator provided'),
      ),
    ),
    skip: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.description('The number of records to skip. Must be a positive integer. Default is 0'),
      v.metadata({ default: 0 }),
    ),
    take: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '25',
      ),
      v.description('The number of records to return per page. Must be more than 0. Default is 25'),
      v.metadata({ default: 25 }),
    ),
  }),
  response: MemberVotingRecordViewModelSchema,
})

export const getDataDivisionsSearchHandler = defineHandler({
  query: v.object({
    SearchTerm: v.optional(
      v.pipe(
        v.nullable(v.string()),
        v.description('Divisions containing search term within title or number'),
      ),
    ),
    MemberId: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        ),
        v.description('Divisions returning Member with Member ID voting records'),
      ),
    ),
    IncludeWhenMemberWasTeller: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        ),
        v.description('Divisions where member was a teller as well as if they actually voted'),
      ),
    ),
    StartDate: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'Divisions where division date in one or after date provided. Date format is yyyy-MM-dd',
        ),
      ),
    ),
    EndDate: v.optional(
      v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'Divisions where division date in one or before date provided. Date format is yyyy-MM-dd',
        ),
      ),
    ),
    DivisionNumber: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        ),
        v.description(
          'Division Number - as specified by the House, unique within a session. This is different to the division id which uniquely identifies a division in this system and is passed to the GET division endpoint',
        ),
      ),
    ),
    'TotalVotesCast.Comparator': v.optional(ComparatorsSchema),
    'TotalVotesCast.ValueToCompare': v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('value to compare to with the operator provided'),
      ),
    ),
    'Majority.Comparator': v.optional(ComparatorsSchema),
    'Majority.ValueToCompare': v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('value to compare to with the operator provided'),
      ),
    ),
    skip: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.description('The number of records to skip. Must be a positive integer. Default is 0'),
      v.metadata({ default: 0 }),
    ),
    take: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '25',
      ),
      v.description('The number of records to return per page. Must be more than 0. Default is 25'),
      v.metadata({ default: 25 }),
    ),
  }),
  response: v.array(DivisionViewModelSchema),
})

export const getDataDivisionsSearchTotalResultsHandler = defineHandler({
  query: v.partial(
    v.object({
      SearchTerm: v.pipe(
        v.nullable(v.string()),
        v.description('Divisions containing search term within title or number'),
      ),
      MemberId: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        ),
        v.description('Divisions returning Member with Member ID voting records'),
      ),
      IncludeWhenMemberWasTeller: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        ),
        v.description('Divisions where member was a teller as well as if they actually voted'),
      ),
      StartDate: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'Divisions where division date in one or after date provided. Date format is yyyy-MM-dd',
        ),
      ),
      EndDate: v.pipe(
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        v.description(
          'Divisions where division date in one or before date provided. Date format is yyyy-MM-dd',
        ),
      ),
      DivisionNumber: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === 'null' ? null : input)),
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
          ),
        ),
        v.description(
          'Division Number - as specified by the House, unique within a session. This is different to the division id which uniquely identifies a division in this system and is passed to the GET division endpoint',
        ),
      ),
      'TotalVotesCast.Comparator': ComparatorsSchema,
      'TotalVotesCast.ValueToCompare': v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('value to compare to with the operator provided'),
      ),
      'Majority.Comparator': ComparatorsSchema,
      'Majority.ValueToCompare': v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        v.description('value to compare to with the operator provided'),
      ),
    }),
  ),
  response: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
})

export const getDataDivisionsDivisionIdHandler = defineHandler({
  param: v.object({
    divisionId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.description('Division with ID specified'),
    ),
  }),
  response: DivisionViewModelSchema,
})
