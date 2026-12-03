import { type } from 'arktype'

export const ActivateBiddingFunctionRequestSchema = type({}).describe(
  'The request to activate a bidding function.',
)

export type ActivateBiddingFunctionRequestSchema = typeof ActivateBiddingFunctionRequestSchema.infer

export const ArchiveBiddingFunctionRequestSchema = type({}).describe(
  'A request to archive a bidding function.',
)

export type ArchiveBiddingFunctionRequestSchema = typeof ArchiveBiddingFunctionRequestSchema.infer

export const BiddingFunctionSchema = type({
  'biddingFunction?': type('string').describe(
    'The raw Javascript source code of the bidding function.',
  ),
  'name?': type('string').describe(
    'The name of the bidding function that must follow the pattern: `bidders/{bidder_account_id}/biddingFunctions/{bidding_function_name}`.',
  ),
  'state?': type("'STATE_UNSPECIFIED' | 'ACTIVE' | 'ARCHIVED'").describe(
    'Output only. The state of the bidding function.',
  ),
  'type?': type(
    "'FUNCTION_TYPE_UNSPECIFIED' | 'TURTLEDOVE_SIMULATION_BIDDING_FUNCTION' | 'FLEDGE_BIDDING_FUNCTION'",
  ).describe('The type of the bidding function to be created.'),
}).describe(
  'The bidding function to be executed as part of the TURTLEDOVE simulation experiment bidding flow.',
)

export type BiddingFunctionSchema = typeof BiddingFunctionSchema.infer

export const ListBiddingFunctionsResponseSchema = type({
  'biddingFunctions?': type(BiddingFunctionSchema)
    .array()
    .describe("A list of a bidder's bidding functions."),
  'nextPageToken?': type('string').describe(
    'A token which can be passed to a subsequent call to the `ListBiddingFunctions` method to retrieve the next page of results in ListBiddingFunctionsRequest.pageToken.',
  ),
}).describe("A response containing a list of a bidder's bidding functions.")

export type ListBiddingFunctionsResponseSchema = typeof ListBiddingFunctionsResponseSchema.infer
