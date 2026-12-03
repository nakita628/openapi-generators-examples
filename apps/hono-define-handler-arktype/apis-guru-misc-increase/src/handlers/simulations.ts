import { Hono } from 'hono'
import {
  postSimulationsAccountStatementsHandler,
  postSimulationsAccountTransfersAccountTransferIdCompleteHandler,
  postSimulationsAchTransfersAchTransferIdReturnHandler,
  postSimulationsAchTransfersAchTransferIdSubmitHandler,
  postSimulationsCardAuthorizationsHandler,
  postSimulationsCardDisputesCardDisputeIdActionHandler,
  postSimulationsCardRefundsHandler,
  postSimulationsCardSettlementsHandler,
  postSimulationsCheckDepositsCheckDepositIdRejectHandler,
  postSimulationsCheckDepositsCheckDepositIdReturnHandler,
  postSimulationsCheckDepositsCheckDepositIdSubmitHandler,
  postSimulationsCheckTransfersCheckTransferIdDepositHandler,
  postSimulationsCheckTransfersCheckTransferIdMailHandler,
  postSimulationsDigitalWalletTokenRequestsHandler,
  postSimulationsDocumentsHandler,
  postSimulationsInboundAchTransfersHandler,
  postSimulationsInboundRealTimePaymentsTransfersHandler,
  postSimulationsInboundWireDrawdownRequestsHandler,
  postSimulationsInboundWireTransfersHandler,
  postSimulationsWireTransfersWireTransferIdReverseHandler,
  postSimulationsWireTransfersWireTransferIdSubmitHandler,
} from '../routes'

export const simulationsHandler = new Hono()
  .post(
    '/simulations/account_statements',
    postSimulationsAccountStatementsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/simulations/account_transfers/:account_transfer_id/complete',
    postSimulationsAccountTransfersAccountTransferIdCompleteHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/simulations/ach_transfers/:ach_transfer_id/return',
    postSimulationsAchTransfersAchTransferIdReturnHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/simulations/ach_transfers/:ach_transfer_id/submit',
    postSimulationsAchTransfersAchTransferIdSubmitHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/simulations/card_authorizations',
    postSimulationsCardAuthorizationsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/simulations/card_disputes/:card_dispute_id/action',
    postSimulationsCardDisputesCardDisputeIdActionHandler(async (c, { param, json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/simulations/card_refunds',
    postSimulationsCardRefundsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/simulations/card_settlements',
    postSimulationsCardSettlementsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/simulations/check_deposits/:check_deposit_id/reject',
    postSimulationsCheckDepositsCheckDepositIdRejectHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/simulations/check_deposits/:check_deposit_id/return',
    postSimulationsCheckDepositsCheckDepositIdReturnHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/simulations/check_deposits/:check_deposit_id/submit',
    postSimulationsCheckDepositsCheckDepositIdSubmitHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/simulations/check_transfers/:check_transfer_id/deposit',
    postSimulationsCheckTransfersCheckTransferIdDepositHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/simulations/check_transfers/:check_transfer_id/mail',
    postSimulationsCheckTransfersCheckTransferIdMailHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/simulations/digital_wallet_token_requests',
    postSimulationsDigitalWalletTokenRequestsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/simulations/documents',
    postSimulationsDocumentsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/simulations/inbound_ach_transfers',
    postSimulationsInboundAchTransfersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/simulations/inbound_real_time_payments_transfers',
    postSimulationsInboundRealTimePaymentsTransfersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/simulations/inbound_wire_drawdown_requests',
    postSimulationsInboundWireDrawdownRequestsHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/simulations/inbound_wire_transfers',
    postSimulationsInboundWireTransfersHandler(async (c, { json }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/simulations/wire_transfers/:wire_transfer_id/reverse',
    postSimulationsWireTransfersWireTransferIdReverseHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/simulations/wire_transfers/:wire_transfer_id/submit',
    postSimulationsWireTransfersWireTransferIdSubmitHandler(async (c, { param }) => { throw new Error('Not implemented') }),
  )
