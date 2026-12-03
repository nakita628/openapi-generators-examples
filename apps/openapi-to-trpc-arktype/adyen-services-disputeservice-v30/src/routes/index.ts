import { initTRPC } from '@trpc/server'
import { acceptDisputeRouter } from './accept-dispute'
import { defendDisputeRouter } from './defend-dispute'
import { deleteDisputeDefenseDocumentRouter } from './delete-dispute-defense-document'
import { retrieveApplicableDefenseReasonsRouter } from './retrieve-applicable-defense-reasons'
import { supplyDefenseDocumentRouter } from './supply-defense-document'

const t = initTRPC.create()

export const appRouter = t.router({
  acceptDispute: acceptDisputeRouter,
  defendDispute: defendDisputeRouter,
  deleteDisputeDefenseDocument: deleteDisputeDefenseDocumentRouter,
  retrieveApplicableDefenseReasons: retrieveApplicableDefenseReasonsRouter,
  supplyDefenseDocument: supplyDefenseDocumentRouter,
})
