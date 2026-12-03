import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ComparatorsSchema = Schema.Literals([
  'LessThan',
  'LessThanOrEqualTo',
  'EqualTo',
  'GreaterThanOrEqualTo',
  'GreaterThan',
])

export type Comparators = Schema.Schema.Type<typeof ComparatorsSchema>

export const PartyVoteResultViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    partyName: Schema.optionalKey(Schema.NullOr(Schema.String)),
    voteCount: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['partyName', 'voteCount'].includes(key)),
  ),
)

export type PartyVoteResultViewModel = Schema.Schema.Type<typeof PartyVoteResultViewModelSchema>

export const DivisionGroupByPartyViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    content: Schema.optionalKey(Schema.NullOr(Schema.Array(PartyVoteResultViewModelSchema))),
    contentCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ readOnly: true }),
    ),
    date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    divisionId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    notContent: Schema.optionalKey(Schema.NullOr(Schema.Array(PartyVoteResultViewModelSchema))),
    notContentCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ readOnly: true }),
    ),
    number: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'content',
        'contentCount',
        'date',
        'divisionId',
        'notContent',
        'notContentCount',
        'number',
        'title',
      ].includes(key),
    ),
  ),
)

export type DivisionGroupByPartyViewModel = Schema.Schema.Type<
  typeof DivisionGroupByPartyViewModelSchema
>

export const MemberViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    listAs: Schema.optionalKey(Schema.NullOr(Schema.String)),
    memberFrom: Schema.optionalKey(Schema.NullOr(Schema.String)),
    memberId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    name: Schema.optionalKey(Schema.NullOr(Schema.String)),
    party: Schema.optionalKey(Schema.NullOr(Schema.String)),
    partyAbbreviation: Schema.optionalKey(Schema.NullOr(Schema.String)),
    partyColour: Schema.optionalKey(Schema.NullOr(Schema.String)),
    partyIsMainParty: Schema.optionalKey(Schema.Boolean),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'listAs',
        'memberFrom',
        'memberId',
        'name',
        'party',
        'partyAbbreviation',
        'partyColour',
        'partyIsMainParty',
      ].includes(key),
    ),
  ),
)

export type MemberViewModel = Schema.Schema.Type<typeof MemberViewModelSchema>

export const DivisionViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    amendmentMotionNotes: Schema.optionalKey(Schema.NullOr(Schema.String)),
    authoritativeContentCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Authoritative content count is the official count. This is the teller content count when tellers are present, but member content count when there are no tellers.',
      }),
    ),
    authoritativeNotContentCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Authoritative not content count is the official count. This is the teller not content count when tellers are present, but member not content count when there are no tellers.',
      }),
    ),
    contentTellers: Schema.optionalKey(Schema.NullOr(Schema.Array(MemberViewModelSchema))),
    contents: Schema.optionalKey(Schema.NullOr(Schema.Array(MemberViewModelSchema))),
    date: Schema.optionalKey(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    divisionHadTellers: Schema.optionalKey(
      Schema.Boolean.annotate({ description: 'Whether the division had tellers or not' }),
    ),
    divisionId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    divisionWasExclusivelyRemote: Schema.optionalKey(Schema.Boolean),
    isGovernmentContent: Schema.optionalKey(Schema.Boolean),
    isGovernmentWin: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    isHouse: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
    isWhipped: Schema.optionalKey(Schema.Boolean),
    memberContentCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Member content count is the total tally of all members that voted content',
      }),
    ),
    memberNotContentCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description:
          'Member not content count is the total tally of all members that voted not content',
      }),
    ),
    notContentTellers: Schema.optionalKey(Schema.NullOr(Schema.Array(MemberViewModelSchema))),
    notContents: Schema.optionalKey(Schema.NullOr(Schema.Array(MemberViewModelSchema))),
    notes: Schema.optionalKey(Schema.NullOr(Schema.String)),
    number: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    remoteVotingEnd: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    remoteVotingStart: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
    ),
    sponsoringMemberId: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt32()))),
    tellerContentCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Content count is count recorded by the tellers',
      }),
    ),
    tellerNotContentCount: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({
        description: 'Not Content count recorded by the tellers',
      }),
    ),
    title: Schema.optionalKey(Schema.NullOr(Schema.String)),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'amendmentMotionNotes',
        'authoritativeContentCount',
        'authoritativeNotContentCount',
        'contentTellers',
        'contents',
        'date',
        'divisionHadTellers',
        'divisionId',
        'divisionWasExclusivelyRemote',
        'isGovernmentContent',
        'isGovernmentWin',
        'isHouse',
        'isWhipped',
        'memberContentCount',
        'memberNotContentCount',
        'notContentTellers',
        'notContents',
        'notes',
        'number',
        'remoteVotingEnd',
        'remoteVotingStart',
        'sponsoringMemberId',
        'tellerContentCount',
        'tellerNotContentCount',
        'title',
      ].includes(key),
    ),
  ),
)

export type DivisionViewModel = Schema.Schema.Type<typeof DivisionViewModelSchema>

export const MemberVotingRecordViewModelSchema = Schema.StructWithRest(
  Schema.Struct({
    memberId: Schema.optionalKey(Schema.Number.check(Schema.isInt32())),
    memberWasContent: Schema.optionalKey(Schema.Boolean),
    memberWasTeller: Schema.optionalKey(Schema.Boolean),
    publishedDivision: Schema.optionalKey(DivisionViewModelSchema),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['memberId', 'memberWasContent', 'memberWasTeller', 'publishedDivision'].includes(key),
    ),
  ),
)

export type MemberVotingRecordViewModel = Schema.Schema.Type<
  typeof MemberVotingRecordViewModelSchema
>

export const getDataDivisionsGroupedbypartyHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      SearchTerm: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Divisions containing search term within title or number',
        }),
      ),
      MemberId: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt32()),
            ),
          ),
        ).annotate({ description: 'Divisions returning Member with Member ID voting records' }),
      ),
      IncludeWhenMemberWasTeller: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              ).pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              ),
            ),
          ),
        ).annotate({
          description: 'Divisions where member was a teller as well as if they actually voted',
        }),
      ),
      StartDate: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({
          description:
            'Divisions where division date in one or after date provided. Date format is yyyy-MM-dd',
        }),
      ),
      EndDate: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({
          description:
            'Divisions where division date in one or before date provided. Date format is yyyy-MM-dd',
        }),
      ),
      DivisionNumber: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt32()),
            ),
          ),
        ).annotate({
          description:
            'Division Number - as specified by the House, unique within a session. This is different to the division id which uniquely identifies a division in this system and is passed to the GET division endpoint',
        }),
      ),
      'TotalVotesCast.Comparator': Schema.optionalKey(ComparatorsSchema),
      'TotalVotesCast.ValueToCompare': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({ description: 'value to compare to with the operator provided' }),
      ),
      'Majority.Comparator': Schema.optionalKey(ComparatorsSchema),
      'Majority.ValueToCompare': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({ description: 'value to compare to with the operator provided' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(DivisionGroupByPartyViewModelSchema),
})

export const getDataDivisionsMembervotingHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      MemberId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isInt32(),
          Schema.isGreaterThanOrEqualTo(1),
          Schema.isLessThanOrEqualTo(2147483647),
        )
        .annotate({ description: 'Id number of a Member whose voting records are to be returned' }),
      SearchTerm: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Divisions containing search term within title or number',
        }),
      ),
      IncludeWhenMemberWasTeller: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              ).pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              ),
            ),
          ),
        ).annotate({
          description: 'Divisions where member was a teller as well as if they actually voted',
        }),
      ),
      StartDate: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({
          description:
            'Divisions where division date in one or after date provided. Date format is yyyy-MM-dd',
        }),
      ),
      EndDate: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({
          description:
            'Divisions where division date in one or before date provided. Date format is yyyy-MM-dd',
        }),
      ),
      DivisionNumber: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt32()),
            ),
          ),
        ).annotate({
          description:
            'Division Number - as specified by the House, unique within a session. This is different to the division id which uniquely identifies a division in this system and is passed to the GET division endpoint',
        }),
      ),
      'TotalVotesCast.Comparator': Schema.optionalKey(ComparatorsSchema),
      'TotalVotesCast.ValueToCompare': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({ description: 'value to compare to with the operator provided' }),
      ),
      'Majority.Comparator': Schema.optionalKey(ComparatorsSchema),
      'Majority.ValueToCompare': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({ description: 'value to compare to with the operator provided' }),
      ),
      skip: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({
          description: 'The number of records to skip. Must be a positive integer. Default is 0',
        }),
      take: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25)))
        .annotate({
          description:
            'The number of records to return per page. Must be more than 0. Default is 25',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(MemberVotingRecordViewModelSchema),
})

export const getDataDivisionsSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      SearchTerm: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Divisions containing search term within title or number',
        }),
      ),
      MemberId: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt32()),
            ),
          ),
        ).annotate({ description: 'Divisions returning Member with Member ID voting records' }),
      ),
      IncludeWhenMemberWasTeller: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              ).pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              ),
            ),
          ),
        ).annotate({
          description: 'Divisions where member was a teller as well as if they actually voted',
        }),
      ),
      StartDate: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({
          description:
            'Divisions where division date in one or after date provided. Date format is yyyy-MM-dd',
        }),
      ),
      EndDate: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({
          description:
            'Divisions where division date in one or before date provided. Date format is yyyy-MM-dd',
        }),
      ),
      DivisionNumber: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt32()),
            ),
          ),
        ).annotate({
          description:
            'Division Number - as specified by the House, unique within a session. This is different to the division id which uniquely identifies a division in this system and is passed to the GET division endpoint',
        }),
      ),
      'TotalVotesCast.Comparator': Schema.optionalKey(ComparatorsSchema),
      'TotalVotesCast.ValueToCompare': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({ description: 'value to compare to with the operator provided' }),
      ),
      'Majority.Comparator': Schema.optionalKey(ComparatorsSchema),
      'Majority.ValueToCompare': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({ description: 'value to compare to with the operator provided' }),
      ),
      skip: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0)))
        .annotate({
          description: 'The number of records to skip. Must be a positive integer. Default is 0',
        }),
      take: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(25)))
        .annotate({
          description:
            'The number of records to return per page. Must be more than 0. Default is 25',
        }),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(DivisionViewModelSchema)),
})

export const getDataDivisionsSearchTotalResultsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      SearchTerm: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({
          description: 'Divisions containing search term within title or number',
        }),
      ),
      MemberId: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt32()),
            ),
          ),
        ).annotate({ description: 'Divisions returning Member with Member ID voting records' }),
      ),
      IncludeWhenMemberWasTeller: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              ).pipe(
                Schema.decodeTo(
                  Schema.Boolean,
                  SchemaTransformation.transform({
                    decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                    encode: (output) => (output ? 'true' : 'false'),
                  }),
                ),
              ),
            ),
          ),
        ).annotate({
          description: 'Divisions where member was a teller as well as if they actually voted',
        }),
      ),
      StartDate: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({
          description:
            'Divisions where division date in one or after date provided. Date format is yyyy-MM-dd',
        }),
      ),
      EndDate: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ).annotate({
          description:
            'Divisions where division date in one or before date provided. Date format is yyyy-MM-dd',
        }),
      ),
      DivisionNumber: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                .pipe(
                  Schema.decodeTo(
                    Schema.Finite,
                    SchemaTransformation.transform({
                      decode: (input) => Number(input),
                      encode: (output) => String(output),
                    }),
                  ),
                )
                .check(Schema.isInt32()),
            ),
          ),
        ).annotate({
          description:
            'Division Number - as specified by the House, unique within a session. This is different to the division id which uniquely identifies a division in this system and is passed to the GET division endpoint',
        }),
      ),
      'TotalVotesCast.Comparator': Schema.optionalKey(ComparatorsSchema),
      'TotalVotesCast.ValueToCompare': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({ description: 'value to compare to with the operator provided' }),
      ),
      'Majority.Comparator': Schema.optionalKey(ComparatorsSchema),
      'Majority.ValueToCompare': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32())
          .annotate({ description: 'value to compare to with the operator provided' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Number.check(Schema.isInt32())),
})

export const getDataDivisionsDivisionIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      divisionId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ description: 'Division with ID specified' }),
    }),
  ),
  response: Schema.toStandardSchemaV1(DivisionViewModelSchema),
})
