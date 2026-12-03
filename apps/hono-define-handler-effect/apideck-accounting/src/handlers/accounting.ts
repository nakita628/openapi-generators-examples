import { Hono } from 'hono'
import {
  getAccountingBalanceSheetHandler,
  getAccountingBillsHandler,
  postAccountingBillsHandler,
  getAccountingBillsIdHandler,
  deleteAccountingBillsIdHandler,
  patchAccountingBillsIdHandler,
  getAccountingCompanyInfoHandler,
  getAccountingCreditNotesHandler,
  postAccountingCreditNotesHandler,
  getAccountingCreditNotesIdHandler,
  deleteAccountingCreditNotesIdHandler,
  patchAccountingCreditNotesIdHandler,
  getAccountingCustomersHandler,
  postAccountingCustomersHandler,
  getAccountingCustomersIdHandler,
  deleteAccountingCustomersIdHandler,
  patchAccountingCustomersIdHandler,
  getAccountingInvoiceItemsHandler,
  postAccountingInvoiceItemsHandler,
  getAccountingInvoiceItemsIdHandler,
  deleteAccountingInvoiceItemsIdHandler,
  patchAccountingInvoiceItemsIdHandler,
  getAccountingInvoicesHandler,
  postAccountingInvoicesHandler,
  getAccountingInvoicesIdHandler,
  deleteAccountingInvoicesIdHandler,
  patchAccountingInvoicesIdHandler,
  getAccountingJournalEntriesHandler,
  postAccountingJournalEntriesHandler,
  getAccountingJournalEntriesIdHandler,
  deleteAccountingJournalEntriesIdHandler,
  patchAccountingJournalEntriesIdHandler,
  getAccountingLedgerAccountsHandler,
  postAccountingLedgerAccountsHandler,
  getAccountingLedgerAccountsIdHandler,
  deleteAccountingLedgerAccountsIdHandler,
  patchAccountingLedgerAccountsIdHandler,
  getAccountingPaymentsHandler,
  postAccountingPaymentsHandler,
  getAccountingPaymentsIdHandler,
  deleteAccountingPaymentsIdHandler,
  patchAccountingPaymentsIdHandler,
  getAccountingProfitAndLossHandler,
  getAccountingSuppliersHandler,
  postAccountingSuppliersHandler,
  getAccountingSuppliersIdHandler,
  deleteAccountingSuppliersIdHandler,
  patchAccountingSuppliersIdHandler,
  getAccountingTaxRatesHandler,
  postAccountingTaxRatesHandler,
  getAccountingTaxRatesIdHandler,
  deleteAccountingTaxRatesIdHandler,
  patchAccountingTaxRatesIdHandler,
} from '../routes'

export const accountingHandler = new Hono()
  .get(
    '/accounting/balance-sheet',
    getAccountingBalanceSheetHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounting/bills',
    getAccountingBillsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounting/bills',
    postAccountingBillsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounting/bills/:id',
    getAccountingBillsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/accounting/bills/:id',
    deleteAccountingBillsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/accounting/bills/:id',
    patchAccountingBillsIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounting/company-info',
    getAccountingCompanyInfoHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounting/credit-notes',
    getAccountingCreditNotesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounting/credit-notes',
    postAccountingCreditNotesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounting/credit-notes/:id',
    getAccountingCreditNotesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/accounting/credit-notes/:id',
    deleteAccountingCreditNotesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/accounting/credit-notes/:id',
    patchAccountingCreditNotesIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounting/customers',
    getAccountingCustomersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounting/customers',
    postAccountingCustomersHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounting/customers/:id',
    getAccountingCustomersIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/accounting/customers/:id',
    deleteAccountingCustomersIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/accounting/customers/:id',
    patchAccountingCustomersIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounting/invoice-items',
    getAccountingInvoiceItemsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounting/invoice-items',
    postAccountingInvoiceItemsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounting/invoice-items/:id',
    getAccountingInvoiceItemsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/accounting/invoice-items/:id',
    deleteAccountingInvoiceItemsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/accounting/invoice-items/:id',
    patchAccountingInvoiceItemsIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounting/invoices',
    getAccountingInvoicesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounting/invoices',
    postAccountingInvoicesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounting/invoices/:id',
    getAccountingInvoicesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/accounting/invoices/:id',
    deleteAccountingInvoicesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/accounting/invoices/:id',
    patchAccountingInvoicesIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounting/journal-entries',
    getAccountingJournalEntriesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounting/journal-entries',
    postAccountingJournalEntriesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounting/journal-entries/:id',
    getAccountingJournalEntriesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/accounting/journal-entries/:id',
    deleteAccountingJournalEntriesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/accounting/journal-entries/:id',
    patchAccountingJournalEntriesIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounting/ledger-accounts',
    getAccountingLedgerAccountsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounting/ledger-accounts',
    postAccountingLedgerAccountsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounting/ledger-accounts/:id',
    getAccountingLedgerAccountsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/accounting/ledger-accounts/:id',
    deleteAccountingLedgerAccountsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/accounting/ledger-accounts/:id',
    patchAccountingLedgerAccountsIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounting/payments',
    getAccountingPaymentsHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounting/payments',
    postAccountingPaymentsHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounting/payments/:id',
    getAccountingPaymentsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/accounting/payments/:id',
    deleteAccountingPaymentsIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/accounting/payments/:id',
    patchAccountingPaymentsIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounting/profit-and-loss',
    getAccountingProfitAndLossHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounting/suppliers',
    getAccountingSuppliersHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounting/suppliers',
    postAccountingSuppliersHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounting/suppliers/:id',
    getAccountingSuppliersIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/accounting/suppliers/:id',
    deleteAccountingSuppliersIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/accounting/suppliers/:id',
    patchAccountingSuppliersIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounting/tax-rates',
    getAccountingTaxRatesHandler(async (c, { query, header }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/accounting/tax-rates',
    postAccountingTaxRatesHandler(async (c, { query, header, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/accounting/tax-rates/:id',
    getAccountingTaxRatesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/accounting/tax-rates/:id',
    deleteAccountingTaxRatesIdHandler(async (c, { param, query, header }) => { throw new Error('Not implemented') }),
  )
  .patch(
    '/accounting/tax-rates/:id',
    patchAccountingTaxRatesIdHandler(async (c, { param, query, header, json }) => { throw new Error('Not implemented') }),
  )
