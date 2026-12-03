import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  AddParticipantsSearchResultSchema,
  BasicSearchResultSchema,
  DirectoryResultSchema,
  FlaggedItemsResultSchema,
  GetSpacesResultSchema,
  LabelIdsSchema,
  ParticipantAddResultSchema,
  ParticipantSpaceWrapperSchema,
  ParticipantsImportDataResultSchema,
  ParticipantsLikeResultSchema,
  ParticipantsSearchResultLargeSchema,
  ParticipantsSearchResultSchema,
  SpacePinnedTopicSchema,
  SpaceReplySchema,
  SpaceSearchResultDetailedBackSchema,
  SpaceTopicSchema,
  SpaceTopicWithRepliesSchema,
} from '../components'

const t = initTRPC.create()

export const spacesRouter = t.router({
  getSpaces: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          timestamp: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          numberOfResults: Schema.optionalKey(
            Schema.Number.check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(255)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetSpacesResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesCreate: t.procedure
    .output(Schema.toStandardSchemaV1(ParticipantSpaceWrapperSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesDirectory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sortBy: Schema.Literals([
            'LAST_CONTENT',
            'NAME',
            'NUMBER_OF_USERS',
            'CREATION_DATE',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('LAST_CONTENT'))),
          sortOrder: Schema.Literals(['ASCENDING', 'DESCENDING']).pipe(
            Schema.withDecodingDefault(Effect.succeed('ASCENDING')),
          ),
          filter: Schema.Literals([
            'NONE',
            'JOINED',
            'REQUESTED',
            'OPEN',
            'CLOSED',
            'NOT_JOINED_REQUESTED',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('NONE'))),
          query: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          pagePointer: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          numberOfResults: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(255),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DirectoryResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesExistsName: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSpacesFlagItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesFlagged: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          searchDirection: Schema.Literals(['BEFORE', 'AFTER']).pipe(
            Schema.withDecodingDefault(Effect.succeed('BEFORE')),
          ),
          timestamp: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          searchPointer: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          numberOfResults: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(255),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FlaggedItemsResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIds: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ids: Schema.Array(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetSpacesResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesItemItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSpacesLikeItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesLikesItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
          searchPointer: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          numberOfResults: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(255),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ParticipantsLikeResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSpacesSearchAddRecent: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putSpacesSearchCancelSearchId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          searchId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSearchRecent: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getSpacesSearchStartBasic: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope: Schema.Literals(['ALL', 'SPACES', 'TOPICBY', 'FILES', 'TAGS', 'LABELS', 'DATE']),
          searchTerm: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
          startTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          endTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          prioritySpaces: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 2048, {
                  expected: 'a string of at most 2048 characters',
                }),
              ),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BasicSearchResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSearchStartDetailed: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          scope: Schema.Literals(['ALL', 'SPACES', 'TOPICBY', 'FILES', 'TAGS', 'LABELS', 'DATE']),
          searchTerm: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
          startTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          endTime: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          spaceId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
          searchId: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SpaceSearchResultDetailedBackSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSpacesTopicTopicIdUpdateTags: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          topicId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpaceTopicSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSpacesUnflagItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSpacesUnlikeItemId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          itemId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSpacesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ParticipantSpaceWrapperSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdJoin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ParticipantSpaceWrapperSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdLabelsAssign: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(LabelIdsSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSpacesIdLabelsUnassign: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(LabelIdsSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdLeave: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdParticipant: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ParticipantAddResultSchema)))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesIdParticipantRemove: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdParticipants: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
          sortBy: Schema.Literals(['DISPLAY_NAME', 'NAME', 'FIRST_NAME']).pipe(
            Schema.withDecodingDefault(Effect.succeed('NAME')),
          ),
          sortOrder: Schema.Literals(['ASCENDING', 'DESCENDING']).pipe(
            Schema.withDecodingDefault(Effect.succeed('ASCENDING')),
          ),
          filterType: Schema.Literals(['NONE', 'ACCESS_TYPE', 'ROLE', 'STATE']),
          filterValue: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          query: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          searchPointer: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          numberOfResults: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(255),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ParticipantsSearchResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdParticipantsPending: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
          searchPointer: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ),
          ),
          numberOfResults: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(255),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ParticipantsSearchResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdPinnedTopics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SpacePinnedTopicSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdSearchParticipantsToAdd: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
          query: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(AddParticipantsSearchResultSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesIdSearchSpaceParticipants: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
          query: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(ParticipantsSearchResultLargeSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSpacesIdUpdateTimestamp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSpacesSpaceIdParticipant: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdParticipantImport: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ParticipantsImportDataResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdParticipantRequest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdParticipantParticipantIdDeny: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
          participantId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdParticipantParticipantIdGrant: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
          participantId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdTopic: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpaceTopicSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdTopicTopicId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
          topicId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
          numberOfReplies: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(255),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpaceTopicWithRepliesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSpacesSpaceIdTopicTopicId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
          topicId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpaceTopicSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdTopicTopicIdReply: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
          topicId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
          searchDirection: Schema.Literals(['BEFORE', 'AFTER']).pipe(
            Schema.withDecodingDefault(Effect.succeed('BEFORE')),
          ),
          timestamp: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          numberOfResults: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(255),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpaceReplySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postSpacesSpaceIdTopicTopicIdReply: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
          topicId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpaceReplySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSpacesSpaceIdTopicTopicIdReplyReplyId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
          topicId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
          replyId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SpaceReplySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSpacesSpaceIdTopics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
          searchDirection: Schema.Literals(['BEFORE', 'AFTER']).pipe(
            Schema.withDecodingDefault(Effect.succeed('BEFORE')),
          ),
          timestamp: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          numberOfResults: Schema.Number.check(
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(255),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(SpaceTopicSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSpacesSpaceIdWelcomeboxContent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          spaceId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
          content: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSpacesTopicIdPin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          topicId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putSpacesTopicIdUnpin: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          topicId: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 2048, {
              expected: 'a string of at most 2048 characters',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
