import { Hono } from 'hono'
import {
  getGovApiHandler,
  getGovCommitHandler,
  getGovMembersProposalsHandler,
  getGovMembersProposalsProposalIdHandler,
  getGovMembersProposalsProposalIdActionsHandler,
  getGovMembersProposalsProposalIdBallotsMemberIdHandler,
  postGovMembersProposalsProposalIdBallotsMemberIdSubmitHandler,
  postGovMembersProposalsProposalIdWithdrawHandler,
  postGovMembersProposalsCreateHandler,
  getGovMembersStateDigestsMemberIdHandler,
  postGovMembersStateDigestsMemberIdAckHandler,
  postGovMembersStateDigestsMemberIdUpdateHandler,
  getGovReceiptHandler,
  getGovReceiptCoseHandler,
  getGovRecoveryEncryptedSharesMemberIdHandler,
  postGovRecoveryMembersMemberIdRecoverHandler,
  getGovServiceConstitutionHandler,
  getGovServiceInfoHandler,
  getGovServiceJavascriptAppHandler,
  getGovServiceJavascriptModulesHandler,
  getGovServiceJavascriptModulesModuleNameHandler,
  getGovServiceJoinPolicyHandler,
  getGovServiceJwkHandler,
  getGovServiceMembersHandler,
  getGovServiceMembersMemberIdHandler,
  getGovServiceNodesHandler,
  getGovServiceNodesNodeIdHandler,
  getGovServiceTransactionsCommitHandler,
  getGovServiceTransactionsTransactionIdHandler,
  getGovServiceUsersHandler,
  getGovServiceUsersUserIdHandler,
  getGovTxHandler,
} from '../routes'

export const govHandler = new Hono()
  .get(
    '/gov/api',
    getGovApiHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gov/commit',
    getGovCommitHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gov/members/proposals',
    getGovMembersProposalsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gov/members/proposals/:proposalId',
    getGovMembersProposalsProposalIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gov/members/proposals/:proposalId/actions',
    getGovMembersProposalsProposalIdActionsHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gov/members/proposals/:proposalId/ballots/:memberId',
    getGovMembersProposalsProposalIdBallotsMemberIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gov/members/proposals/:proposalId/ballots/:memberId:submit',
    postGovMembersProposalsProposalIdBallotsMemberIdSubmitHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/gov/members/proposals/:proposalId:withdraw',
    postGovMembersProposalsProposalIdWithdrawHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gov/members/proposals:create',
    postGovMembersProposalsCreateHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gov/members/state-digests/:memberId',
    getGovMembersStateDigestsMemberIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gov/members/state-digests/:memberId:ack',
    postGovMembersStateDigestsMemberIdAckHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gov/members/state-digests/:memberId:update',
    postGovMembersStateDigestsMemberIdUpdateHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gov/receipt',
    getGovReceiptHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gov/receipt/cose',
    getGovReceiptCoseHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gov/recovery/encrypted-shares/:memberId',
    getGovRecoveryEncryptedSharesMemberIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/gov/recovery/members/:memberId:recover',
    postGovRecoveryMembersMemberIdRecoverHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gov/service/constitution',
    getGovServiceConstitutionHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gov/service/info',
    getGovServiceInfoHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gov/service/javascript-app',
    getGovServiceJavascriptAppHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gov/service/javascript-modules',
    getGovServiceJavascriptModulesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gov/service/javascript-modules/:moduleName',
    getGovServiceJavascriptModulesModuleNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gov/service/join-policy',
    getGovServiceJoinPolicyHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gov/service/jwk',
    getGovServiceJwkHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gov/service/members',
    getGovServiceMembersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gov/service/members/:memberId',
    getGovServiceMembersMemberIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gov/service/nodes',
    getGovServiceNodesHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gov/service/nodes/:nodeId',
    getGovServiceNodesNodeIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gov/service/transactions/commit',
    getGovServiceTransactionsCommitHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gov/service/transactions/:transactionId',
    getGovServiceTransactionsTransactionIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gov/service/users',
    getGovServiceUsersHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gov/service/users/:userId',
    getGovServiceUsersUserIdHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/gov/tx',
    getGovTxHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
