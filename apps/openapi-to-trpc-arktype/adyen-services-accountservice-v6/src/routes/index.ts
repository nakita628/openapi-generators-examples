import { initTRPC } from '@trpc/server'
import { checkAccountHolderRouter } from './check-account-holder'
import { closeAccountRouter } from './close-account'
import { closeAccountHolderRouter } from './close-account-holder'
import { closeStoresRouter } from './close-stores'
import { createAccountRouter } from './create-account'
import { createAccountHolderRouter } from './create-account-holder'
import { deleteBankAccountsRouter } from './delete-bank-accounts'
import { deleteLegalArrangementsRouter } from './delete-legal-arrangements'
import { deletePayoutMethodsRouter } from './delete-payout-methods'
import { deleteShareholdersRouter } from './delete-shareholders'
import { deleteSignatoriesRouter } from './delete-signatories'
import { getAccountHolderRouter } from './get-account-holder'
import { getTaxFormRouter } from './get-tax-form'
import { getUploadedDocumentsRouter } from './get-uploaded-documents'
import { suspendAccountHolderRouter } from './suspend-account-holder'
import { unSuspendAccountHolderRouter } from './un-suspend-account-holder'
import { updateAccountRouter } from './update-account'
import { updateAccountHolderRouter } from './update-account-holder'
import { updateAccountHolderStateRouter } from './update-account-holder-state'
import { uploadDocumentRouter } from './upload-document'

const t = initTRPC.create()

export const appRouter = t.router({
  checkAccountHolder: checkAccountHolderRouter,
  closeAccount: closeAccountRouter,
  closeAccountHolder: closeAccountHolderRouter,
  closeStores: closeStoresRouter,
  createAccount: createAccountRouter,
  createAccountHolder: createAccountHolderRouter,
  deleteBankAccounts: deleteBankAccountsRouter,
  deleteLegalArrangements: deleteLegalArrangementsRouter,
  deletePayoutMethods: deletePayoutMethodsRouter,
  deleteShareholders: deleteShareholdersRouter,
  deleteSignatories: deleteSignatoriesRouter,
  getAccountHolder: getAccountHolderRouter,
  getTaxForm: getTaxFormRouter,
  getUploadedDocuments: getUploadedDocumentsRouter,
  suspendAccountHolder: suspendAccountHolderRouter,
  unSuspendAccountHolder: unSuspendAccountHolderRouter,
  updateAccount: updateAccountRouter,
  updateAccountHolder: updateAccountHolderRouter,
  updateAccountHolderState: updateAccountHolderStateRouter,
  uploadDocument: uploadDocumentRouter,
})
