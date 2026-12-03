import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  AnsweringBodySchema,
  BiographyExperienceListItemSchema,
  ConstituencyItemSchema,
  ConstituencyMembersServiceSearchResultSchema,
  ConstituencyRepresentationListItemSchema,
  ContactInformationListItemSchema,
  DebateContributionMembersServiceSearchResultSchema,
  EarlyDayMotionMembersServiceSearchResultSchema,
  ElectionResultItemSchema,
  ElectionResultListItemSchema,
  GenericReferenceDataSchema,
  GovernmentDepartmentSchema,
  GovernmentOppositionPostItemSchema,
  LocationItemSchema,
  LordsByTypeMembersServiceSearchResultSchema,
  MemberBiographyItemSchema,
  MemberFocusListItemSchema,
  MemberHistoryItemSchema,
  MemberItemSchema,
  MemberMembersServiceSearchResultSchema,
  MembersInterestsMembersServiceSearchResultSchema,
  MembersStaffMembersServiceSearchResultSchema,
  PartyMembersServiceSearchResultSchema,
  PartySeatCountMembersServiceSearchResultSchema,
  RegisteredInterestCategoryListItemSchema,
  StaffListItemSchema,
  StringItemSchema,
  VoteMembersServiceSearchResultSchema,
  WrittenQuestionMembersServiceSearchResultSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/Location/Browse/:locationType/:locationName',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(LocationItemSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(LocationItemSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(LocationItemSchema)) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns a list of locations, both parent and child',
      tags: ['Location'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          locationType: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 3]))),
          locationName: Schema.String,
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Location/Constituency/Search',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ConstituencyMembersServiceSearchResultSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(ConstituencyMembersServiceSearchResultSchema),
              ),
            },
            'text/plain': {
              schema: resolver(
                Schema.toStandardSchemaV1(ConstituencyMembersServiceSearchResultSchema),
              ),
            },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
      },
      summary: 'Returns a list of constituencies',
      tags: ['Location'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          searchText: Schema.optionalKey(Schema.String),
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Location/Constituency/:id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConstituencyItemSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(ConstituencyItemSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(ConstituencyItemSchema)) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns a constituency by ID',
      tags: ['Location'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Location/Constituency/:id/ElectionResult/Latest',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ElectionResultItemSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(ElectionResultItemSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(ElectionResultItemSchema)) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns latest election result by constituency id',
      tags: ['Location'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Location/Constituency/:id/ElectionResult/:electionId',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ElectionResultItemSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(ElectionResultItemSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(ElectionResultItemSchema)) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns an election result by constituency and election id',
      tags: ['Location'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
          electionId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Location/Constituency/:id/ElectionResults',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ElectionResultListItemSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ElectionResultListItemSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ElectionResultListItemSchema)),
            },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns a list of election results by constituency ID',
      tags: ['Location'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Location/Constituency/:id/Geometry',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StringItemSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(StringItemSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(StringItemSchema)) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns geometry by constituency ID',
      tags: ['Location'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Location/Constituency/:id/Representations',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConstituencyRepresentationListItemSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ConstituencyRepresentationListItemSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ConstituencyRepresentationListItemSchema)),
            },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns a list of representations by constituency ID',
      tags: ['Location'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Location/Constituency/:id/Synopsis',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StringItemSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(StringItemSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(StringItemSchema)) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns a synopsis by constituency ID',
      tags: ['Location'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/LordsInterests/Register',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(MembersInterestsMembersServiceSearchResultSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(MembersInterestsMembersServiceSearchResultSchema),
              ),
            },
            'text/plain': {
              schema: resolver(
                Schema.toStandardSchemaV1(MembersInterestsMembersServiceSearchResultSchema),
              ),
            },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
      },
      summary: 'Returns a list of registered interests',
      tags: ['LordsInterests'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          searchTerm: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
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
          includeDeleted: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/LordsInterests/Staff',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(MembersStaffMembersServiceSearchResultSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(MembersStaffMembersServiceSearchResultSchema),
              ),
            },
            'text/plain': {
              schema: resolver(
                Schema.toStandardSchemaV1(MembersStaffMembersServiceSearchResultSchema),
              ),
            },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
      },
      summary: 'Returns a list of staff',
      tags: ['LordsInterests'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          searchTerm: Schema.optionalKey(Schema.String),
          page: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Members/History',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(MemberHistoryItemSchema))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(MemberHistoryItemSchema))),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(MemberHistoryItemSchema))),
            },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return members by ID with list of their historical names, parties and memberships',
      tags: ['Members'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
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
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Members/Search',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MemberMembersServiceSearchResultSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(MemberMembersServiceSearchResultSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(MemberMembersServiceSearchResultSchema)),
            },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
      },
      summary: 'Returns a list of current members of the Commons or Lords',
      tags: ['Members'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Name: Schema.optionalKey(Schema.String),
          Location: Schema.optionalKey(Schema.String),
          PostTitle: Schema.optionalKey(Schema.String),
          PartyId: Schema.optionalKey(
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
          House: Schema.optionalKey(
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
              .pipe(Schema.decodeTo(Schema.Literals([1, 2]))),
          ),
          ConstituencyId: Schema.optionalKey(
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
          NameStartsWith: Schema.optionalKey(Schema.String),
          Gender: Schema.optionalKey(Schema.String),
          MembershipStartedSince: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'MembershipEnded.MembershipEndedSince': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'MembershipEnded.MembershipEndReasonIds': Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(
                Schema.Array(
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
            ),
          ),
          'MembershipInDateRange.WasMemberOnOrAfter': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'MembershipInDateRange.WasMemberOnOrBefore': Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          'MembershipInDateRange.WasMemberOfHouse': Schema.optionalKey(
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
              .pipe(Schema.decodeTo(Schema.Literals([1, 2]))),
          ),
          IsEligible: Schema.optionalKey(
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
          IsCurrentMember: Schema.optionalKey(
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
          PolicyInterestId: Schema.optionalKey(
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
          Experience: Schema.optionalKey(Schema.String),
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Members/SearchHistorical',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MemberMembersServiceSearchResultSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(MemberMembersServiceSearchResultSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(MemberMembersServiceSearchResultSchema)),
            },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
      },
      summary: 'Returns a list of members of the Commons or Lords',
      tags: ['Members'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.optionalKey(Schema.String),
          dateToSearchFor: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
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
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(20))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Members/:id',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(MemberItemSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(MemberItemSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(MemberItemSchema)) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return member by ID',
      tags: ['Members'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          detailsForDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Members/:id/Biography',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MemberBiographyItemSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(MemberBiographyItemSchema)) },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(MemberBiographyItemSchema)),
            },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return biography of member by ID',
      tags: ['Members'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Members/:id/Contact',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ContactInformationListItemSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(ContactInformationListItemSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(ContactInformationListItemSchema)),
            },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return list of contact details of member by ID',
      tags: ['Members'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Members/:id/ContributionSummary',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(DebateContributionMembersServiceSearchResultSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(DebateContributionMembersServiceSearchResultSchema),
              ),
            },
            'text/plain': {
              schema: resolver(
                Schema.toStandardSchemaV1(DebateContributionMembersServiceSearchResultSchema),
              ),
            },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return contribution summary of member by ID',
      tags: ['Members'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Members/:id/Edms',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(EarlyDayMotionMembersServiceSearchResultSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(EarlyDayMotionMembersServiceSearchResultSchema),
              ),
            },
            'text/plain': {
              schema: resolver(
                Schema.toStandardSchemaV1(EarlyDayMotionMembersServiceSearchResultSchema),
              ),
            },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return list of early day motions of member by ID',
      tags: ['Members'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Members/:id/Experience',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(BiographyExperienceListItemSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(BiographyExperienceListItemSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(BiographyExperienceListItemSchema)),
            },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return experience of member by ID',
      tags: ['Members'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Members/:id/Focus',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(MemberFocusListItemSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(MemberFocusListItemSchema)) },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(MemberFocusListItemSchema)),
            },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return list of areas of focus of member by ID',
      tags: ['Members'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Members/:id/LatestElectionResult',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ElectionResultItemSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(ElectionResultItemSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(ElectionResultItemSchema)) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return latest election result of member by ID',
      tags: ['Members'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Members/:id/Portrait',
    describeRoute({
      responses: {
        '200': { description: 'Success' },
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return portrait of member by ID',
      tags: ['Members'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cropType: Schema.optionalKey(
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
              .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2, 3]))),
          ),
          webVersion: Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          )
            .pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Members/:id/PortraitUrl',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StringItemSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(StringItemSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(StringItemSchema)) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return portrait url of member by ID',
      tags: ['Members'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Members/:id/RegisteredInterests',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(RegisteredInterestCategoryListItemSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(RegisteredInterestCategoryListItemSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(RegisteredInterestCategoryListItemSchema)),
            },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return list of registered interests of member by ID',
      tags: ['Members'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          house: Schema.optionalKey(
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
              .pipe(Schema.decodeTo(Schema.Literals([1, 2]))),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Members/:id/Staff',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StaffListItemSchema)),
            },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(StaffListItemSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(StaffListItemSchema)) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return list of staff of member by ID',
      tags: ['Members'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Members/:id/Synopsis',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StringItemSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(StringItemSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(StringItemSchema)) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return synopsis of member by ID',
      tags: ['Members'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Members/:id/Thumbnail',
    describeRoute({
      responses: {
        '200': { description: 'Success' },
        '204': { description: 'No Content' },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return thumbnail of member by ID',
      tags: ['Members'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Members/:id/ThumbnailUrl',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(StringItemSchema)) },
            'text/json': { schema: resolver(Schema.toStandardSchemaV1(StringItemSchema)) },
            'text/plain': { schema: resolver(Schema.toStandardSchemaV1(StringItemSchema)) },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return thumbnail url of member by ID',
      tags: ['Members'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Members/:id/Voting',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(VoteMembersServiceSearchResultSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(VoteMembersServiceSearchResultSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(VoteMembersServiceSearchResultSchema)),
            },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return list of votes by member by ID',
      tags: ['Members'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          house: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([1, 2]))),
          page: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Members/:id/WrittenQuestions',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(WrittenQuestionMembersServiceSearchResultSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(WrittenQuestionMembersServiceSearchResultSchema),
              ),
            },
            'text/plain': {
              schema: resolver(
                Schema.toStandardSchemaV1(WrittenQuestionMembersServiceSearchResultSchema),
              ),
            },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Return list of written questions by member by ID',
      tags: ['Members'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Parties/GetActive/:house',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PartyMembersServiceSearchResultSchema)),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(PartyMembersServiceSearchResultSchema)),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(PartyMembersServiceSearchResultSchema)),
            },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
      },
      summary: 'Returns a list of current parties with at least one active member.',
      tags: ['Parties'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          house: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([1, 2]))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Parties/LordsByType/:forDate',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(LordsByTypeMembersServiceSearchResultSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(LordsByTypeMembersServiceSearchResultSchema),
              ),
            },
            'text/plain': {
              schema: resolver(
                Schema.toStandardSchemaV1(LordsByTypeMembersServiceSearchResultSchema),
              ),
            },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
      },
      summary: 'Returns the composition of the House of Lords by peerage type.',
      tags: ['Parties'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Parties/StateOfTheParties/:house/:forDate',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(PartySeatCountMembersServiceSearchResultSchema),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(PartySeatCountMembersServiceSearchResultSchema),
              ),
            },
            'text/plain': {
              schema: resolver(
                Schema.toStandardSchemaV1(PartySeatCountMembersServiceSearchResultSchema),
              ),
            },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
      },
      summary: 'Returns current state of parties',
      tags: ['Parties'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          house: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([1, 2]))),
          forDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Posts/Departments/:type',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(GovernmentDepartmentSchema))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(GovernmentDepartmentSchema))),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(GovernmentDepartmentSchema))),
            },
          },
          description: 'Success',
        },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns a list of departments.',
      tags: ['Posts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          type: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .pipe(Schema.decodeTo(Schema.Literals([0, 1, 2]))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Posts/GovernmentPosts',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(GovernmentOppositionPostItemSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(GovernmentOppositionPostItemSchema)),
              ),
            },
            'text/plain': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(GovernmentOppositionPostItemSchema)),
              ),
            },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns a list of government posts.',
      tags: ['Posts'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          departmentId: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Posts/OppositionPosts',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(GovernmentOppositionPostItemSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(GovernmentOppositionPostItemSchema)),
              ),
            },
            'text/plain': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(GovernmentOppositionPostItemSchema)),
              ),
            },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns a list of opposition posts.',
      tags: ['Posts'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          departmentId: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Posts/SpeakerAndDeputies/:forDate',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(MemberItemSchema))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(MemberItemSchema))),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(MemberItemSchema))),
            },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns a list containing the speaker and deputy speakers.',
      tags: ['Posts'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          forDate: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Posts/Spokespersons',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(GovernmentOppositionPostItemSchema)),
              ),
            },
            'text/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(GovernmentOppositionPostItemSchema)),
              ),
            },
            'text/plain': {
              schema: resolver(
                Schema.toStandardSchemaV1(Schema.Array(GovernmentOppositionPostItemSchema)),
              ),
            },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns a list of spokespersons.',
      tags: ['Posts'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          partyId: Schema.optionalKey(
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Reference/AnsweringBodies',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(AnsweringBodySchema))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(AnsweringBodySchema))),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(AnsweringBodySchema))),
            },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
      },
      summary: 'Returns a list of answering bodies.',
      tags: ['Reference'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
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
          nameContains: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Reference/Departments',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(GovernmentDepartmentSchema))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(GovernmentDepartmentSchema))),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(GovernmentDepartmentSchema))),
            },
          },
          description: 'Success',
        },
        '400': { description: 'Bad Request' },
      },
      summary: 'Returns a list of departments.',
      tags: ['Reference'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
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
          nameContains: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Reference/Departments/:id/Logo',
    describeRoute({
      responses: {
        '200': { description: 'Success' },
        '400': { description: 'Bad Request' },
        '404': { description: 'Not Found' },
      },
      summary: 'Returns department logo.',
      tags: ['Reference'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/Reference/PolicyInterests',
    describeRoute({
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(GenericReferenceDataSchema))),
            },
            'text/json': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(GenericReferenceDataSchema))),
            },
            'text/plain': {
              schema: resolver(Schema.toStandardSchemaV1(Schema.Array(GenericReferenceDataSchema))),
            },
          },
          description: 'Success',
        },
      },
      summary: 'Returns a list of policy interest.',
      tags: ['Reference'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
