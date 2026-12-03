import { t } from 'elysia'

export const ActivateBiddingFunctionRequestSchema = t.Object(
  {},
  { description: 'The request to activate a bidding function.' },
)

export const ArchiveBiddingFunctionRequestSchema = t.Object(
  {},
  { description: 'A request to archive a bidding function.' },
)

export const BiddingFunctionSchema = t.Object(
  {
    biddingFunction: t.Optional(
      t.String({ description: 'The raw Javascript source code of the bidding function.' }),
    ),
    name: t.Optional(
      t.String({
        description:
          'The name of the bidding function that must follow the pattern: `bidders/{bidder_account_id}/biddingFunctions/{bidding_function_name}`.',
      }),
    ),
    state: t.ReadonlyOptional(
      t.UnionEnum(['STATE_UNSPECIFIED', 'ACTIVE', 'ARCHIVED'], {
        description: 'Output only. The state of the bidding function.',
        readOnly: true,
        default: undefined,
      }),
    ),
    type: t.Optional(
      t.UnionEnum(
        [
          'FUNCTION_TYPE_UNSPECIFIED',
          'TURTLEDOVE_SIMULATION_BIDDING_FUNCTION',
          'FLEDGE_BIDDING_FUNCTION',
        ],
        { description: 'The type of the bidding function to be created.', default: undefined },
      ),
    ),
  },
  {
    description:
      'The bidding function to be executed as part of the TURTLEDOVE simulation experiment bidding flow.',
  },
)

export const ListBiddingFunctionsResponseSchema = t.Object(
  {
    biddingFunctions: t.Optional(
      t.Array(BiddingFunctionSchema, { description: "A list of a bidder's bidding functions." }),
    ),
    nextPageToken: t.Optional(
      t.String({
        description:
          'A token which can be passed to a subsequent call to the `ListBiddingFunctions` method to retrieve the next page of results in ListBiddingFunctionsRequest.pageToken.',
      }),
    ),
  },
  { description: "A response containing a list of a bidder's bidding functions." },
)
