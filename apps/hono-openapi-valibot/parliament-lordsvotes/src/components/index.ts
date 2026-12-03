import * as v from 'valibot'

export const ComparatorsSchema = v.pipe(
  v.picklist(['LessThan', 'LessThanOrEqualTo', 'EqualTo', 'GreaterThanOrEqualTo', 'GreaterThan']),
  v.metadata({ ref: 'Comparators' }),
)

export type Comparators = v.InferOutput<typeof ComparatorsSchema>

export const PartyVoteResultViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      partyName: v.nullable(v.string()),
      voteCount: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
    }),
  ),
  v.metadata({ ref: 'PartyVoteResultViewModel' }),
)

export type PartyVoteResultViewModel = v.InferOutput<typeof PartyVoteResultViewModelSchema>

export const DivisionGroupByPartyViewModelSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DivisionGroupByPartyViewModel' }),
)

export type DivisionGroupByPartyViewModel = v.InferOutput<
  typeof DivisionGroupByPartyViewModelSchema
>

export const MemberViewModelSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'MemberViewModel' }),
)

export type MemberViewModel = v.InferOutput<typeof MemberViewModelSchema>

export const DivisionViewModelSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'DivisionViewModel' }),
)

export type DivisionViewModel = v.InferOutput<typeof DivisionViewModelSchema>

export const MemberVotingRecordViewModelSchema = v.pipe(
  v.partial(
    v.strictObject({
      memberId: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      memberWasContent: v.boolean(),
      memberWasTeller: v.boolean(),
      publishedDivision: DivisionViewModelSchema,
    }),
  ),
  v.metadata({ ref: 'MemberVotingRecordViewModel' }),
)

export type MemberVotingRecordViewModel = v.InferOutput<typeof MemberVotingRecordViewModelSchema>
