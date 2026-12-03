export const AccountDetailsMulticurrencyAccountExample = {
  description: 'Account details for a multicurrency account.',
  value: {
    account: {
      _links: {
        balances: { href: '/v1/accounts/3dc3d5b3-7023-4848-9853-f5400a64e80f/balances' },
        transactions: { href: '/v1/accounts/3dc3d5b3-7023-4848-9853-f5400a64e80f/transactions' },
      },
      cashAccountType: 'CACC',
      currency: 'XXX',
      iban: 'FR7612345987650123456789014',
      name: 'Aggregation Account',
      ownerName: 'Heike Mustermann',
      product: 'Multicurrency Account',
      resourceId: '3dc3d5b3-7023-4848-9853-f5400a64e80f',
    },
  },
} as const

export const AccountDetailsRegularAccountExample = {
  description: 'Account details for a regular Account.',
  value: {
    account: {
      _links: {
        balances: { href: '/v1/accounts/3dc3d5b3-7023-4848-9853-f5400a64e80f/balances' },
        transactions: { href: '/v1/accounts/3dc3d5b3-7023-4848-9853-f5400a64e80f/transactions' },
      },
      cashAccountType: 'CACC',
      currency: 'EUR',
      iban: 'FR7612345987650123456789014',
      name: 'Main Account',
      ownerName: 'Heike Mustermann',
      product: 'Girokonto',
      resourceId: '3dc3d5b3-7023-4848-9853-f5400a64e80f',
    },
  },
} as const

export const AccountListExample1Example = {
  description:
    'Response in case of an example, where the consent has been given on two different IBANs.',
  summary: 'Account list Example 1',
  value: {
    accounts: [
      {
        _links: {
          balances: { href: '/v1/accounts/3dc3d5b3-7023-4848-9853-f5400a64e80f/balances' },
          transactions: { href: '/v1/accounts/3dc3d5b3-7023-4848-9853-f5400a64e80f/transactions' },
        },
        cashAccountType: 'CACC',
        currency: 'EUR',
        iban: 'DE2310010010123456789',
        name: 'Main Account',
        product: 'Girokonto',
        resourceId: '3dc3d5b3-7023-4848-9853-f5400a64e80f',
      },
      {
        _links: {
          balances: { href: '/v1/accounts/3dc3d5b3-7023-4848-9853-f5400a64e81g/balances' },
        },
        cashAccountType: 'CACC',
        currency: 'USD',
        iban: 'DE2310010010123456788',
        name: 'US Dollar Account',
        product: 'FremdwC$hrungskonto',
        resourceId: '3dc3d5b3-7023-4848-9853-f5400a64e81g',
      },
    ],
  },
} as const

export const AccountListExample2Example = {
  description:
    'Response in case of an example where consent on transactions and balances has been given to a multicurrency account which has two sub-accounts with currencies EUR and USD, and where the ASPSP is giving the data access only on sub-account level.\n',
  summary: 'Account list Example 2',
  value: {
    accounts: [
      {
        _links: {
          balances: { href: '/v1/accounts/3dc3d5b3-7023-4848-9853-f5400a64e80f/balances' },
          transactions: { href: '/v1/accounts/3dc3d5b3-7023-4848-9853-f5400a64e80f/transactions' },
        },
        cashAccountType: 'CACC',
        currency: 'EUR',
        iban: 'DE2310010010123456788',
        name: 'Main Account',
        product: 'Girokonto',
        resourceId: '3dc3d5b3-7023-4848-9853-f5400a64e80f',
      },
      {
        _links: {
          balances: { href: '/v1/accounts/3dc3d5b3-7023-4848-9853-f5400a64e81g/balances' },
          transactions: { href: '/v1/accounts/3dc3d5b3-7023-4848-9853-f5400a64e81g/transactions' },
        },
        cashAccountType: 'CACC',
        currency: 'USD',
        iban: 'DE2310010010123456788',
        name: 'US Dollar Account',
        product: 'FremdwC$hrungskonto',
        resourceId: '3dc3d5b3-7023-4848-9853-f5400a64e81g',
      },
    ],
  },
} as const

export const AccountListExample3Example = {
  description:
    'Account list response in case of an example where consent on balances and transactions has been given to \na multicurrency account which has two sub-accounts with currencies EUR and USD and where the ASPSP is giving \nthe data access on aggregation level and on sub-account level.\n',
  summary: 'Account list Example 3',
  value: {
    accounts: [
      {
        _links: {
          balances: { href: '/v1/accounts/3dc3d5b3-7023-4848-9853-f5400a64e333/balances' },
          transactions: { href: '/v1/accounts/3dc3d5b3-7023-4848-9853-f5400a64e333/transactions' },
        },
        cashAccountType: 'CACC',
        currency: 'XXX',
        iban: 'DE2310010010123456788',
        name: 'Aggregation Account',
        product: 'Multi currency account',
        resourceId: '3dc3d5b3-7023-4848-9853-f5400a64e80f',
      },
      {
        _links: {
          balances: { href: '/v1/accounts/3dc3d5b3-7023-4848-9853-f5400a64e80f/balances' },
          transactions: { href: '/v1/accounts/3dc3d5b3-7023-4848-9853-f5400a64e80f/transactions' },
        },
        cashAccountType: 'CACC',
        currency: 'EUR',
        iban: 'DE2310010010123456788',
        name: 'Main Account',
        product: 'Girokonto',
        resourceId: '3dc3d5b3-7023-4848-9853-f5400a64e80f',
      },
      {
        _links: {
          balances: { href: '/v1/accounts/3dc3d5b3-7023-4848-9853-f5400a64e81g/balances' },
          transactions: { href: '/v1/accounts/3dc3d5b3-7023-4848-9853-f5400a64e81g/transactions' },
        },
        cashAccountType: 'CACC',
        currency: 'USD',
        iban: 'DE2310010010123456788',
        name: 'US Dollar Account',
        product: 'FremdwC$hrungskonto',
        resourceId: '3dc3d5b3-7023-4848-9853-f5400a64e81g',
      },
    ],
  },
} as const

export const AuthorisationConfirmationExampleRedirectExample = {
  description: 'Authorisation confirmation request body for the redirect approach.',
  value: { confirmationCode: '2256ffgh' },
} as const

export const AuthorisationConfirmationResponseExampleExample = {
  description: 'Response of an authorisation confirmation request.',
  value: {
    _links: { status: { href: '/v1/payments/sepa-credit-transfers/qwer3456tzui7890/status' } },
    scaStatus: 'finalised',
  },
} as const

export const AuthorisationListExampleExample = {
  value: { authorisationIds: ['123auth456'] },
} as const

export const BalancesExample1RegularAccountExample = {
  description: 'Response for a read balance request in case of a regular account.',
  value: {
    account: { iban: 'FR7612345987650123456789014' },
    balances: [
      {
        balanceAmount: { amount: '500.00', currency: 'EUR' },
        balanceType: 'closingBooked',
        referenceDate: '2017-10-25',
      },
      {
        balanceAmount: { amount: '900.00', currency: 'EUR' },
        balanceType: 'expected',
        lastChangeDateTime: '2017-10-25T15:30:35.035Z',
      },
    ],
  },
} as const

export const BalancesExample2MulticurrencyAcountExample = {
  description:
    'Response in case of a multicurrency account with one account in EUR,\none in USD, where the ASPSP has delivered a link to the balance endpoint relative to the aggregated\nmulticurrency account (aggregation level).\n',
  value: {
    balances: [
      {
        balanceAmount: { amount: '500.00', currency: 'EUR' },
        balanceType: 'closingBooked',
        referenceDate: '2017-10-25',
      },
      {
        balanceAmount: { amount: '900.00', currency: 'EUR' },
        balanceType: 'expected',
        lastChangeDateTime: '2017-10-25T15:30:35.035Z',
      },
      {
        balanceAmount: { amount: '350.00', currency: 'USD' },
        balanceType: 'closingBooked',
        referenceDate: '2017-10-25',
      },
      {
        balanceAmount: { amount: '350.00', currency: 'USD' },
        balanceType: 'expected',
        lastChangeDateTime: '2017-10-24T14:30:21Z',
      },
    ],
  },
} as const

export const BalancesExample3RegularAccountExample = {
  description:
    'Response in case of a regular account where the corresponding balances in the online channel is reported independently from account statements with fixed dates, i.e. always displaying running balance for current time.',
  value: {
    balances: [
      { balanceAmount: { amount: '1000.00', currency: 'EUR' }, balanceType: 'interimBooked' },
      { balanceAmount: { amount: '300.00', currency: 'EUR' }, balanceType: 'interimAvailable' },
      {
        balanceAmount: { amount: '5300.00', currency: 'EUR' },
        balanceType: 'interimAvailable',
        creditLimitIncluded: true,
      },
    ],
  },
} as const

export const BalancesExampleCardAccountExample = {
  description: 'Response in case of card account balance request.\n',
  value: {
    balances: [
      { debitAccounting: true },
      { balanceAmount: { amount: '14355.78', currency: 'EUR' }, balanceType: 'interimBooked' },
      { balanceAmount: { amount: '4175.86', currency: 'EUR' }, balanceType: 'nonInvoiced' },
    ],
    cardAccount: { maskedPan: '525412******3241' },
  },
} as const

export const BbanExampleIsrCH01Example = { value: '01-43884-8' } as const

export const Camt053SimpleXmlExample = {
  description: 'A camt.053 message',
  value:
    '<?xml version="1.0" encoding="UTF-8"?> <Document xsi:schemaLocation="urn:iso:std:iso:20022:tech:xsd:camt.053.001.04 camt.053.001.04.xsd" xmlns="urn:iso:std:iso:20022:tech:xsd:camt.053.001.04" xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">\n  <BkToCstmrStmt>\n    <GrpHdr>\n      <MsgId>MSGID-C053.01.00.10-110725163809-01</MsgId>\n      <CreDtTm>2017-07-25T19:30:47</CreDtTm>\n      <MsgPgntn>\n        <PgNb>1</PgNb>\n        <LastPgInd>true</LastPgInd>\n      </MsgPgntn>\n    </GrpHdr>\n    <Stmt>\n      <Id>STMID-C053.01.00.10-110725163809-01</Id>\n      <ElctrncSeqNb>147</ElctrncSeqNb>\n      <CreDtTm>2017-07-25T19:30:47</CreDtTm>\n      <Acct>\n        <Id>\n          <IBAN>CH9581320000001998736</IBAN>\n        </Id>\n      </Acct>\n      <Bal>\n        <Tp>\n          <CdOrPrtry>\n            <Cd>OPBD</Cd>\n          </CdOrPrtry>\n        </Tp>\n        <Amt Ccy="CHF">2501.50</Amt>\n        <CdtDbtInd>CRDT</CdtDbtInd>\n        <Dt>\n          <Dt>2017-07-24</Dt>\n        </Dt>\n      </Bal>\n      <Bal>\n        <Tp>\n          <CdOrPrtry>\n            <Cd>CLBD</Cd>\n          </CdOrPrtry>\n        </Tp>\n        <Amt Ccy="CHF">2397.2</Amt>\n        <CdtDbtInd>CRDT</CdtDbtInd>\n        <Dt>\n          <Dt>2017-07-25</Dt>\n        </Dt>\n      </Bal>\n      <Ntry>\n        <NtryRef>010001628</NtryRef>\n        <Amt Ccy="CHF">145.70</Amt>\n        <CdtDbtInd>CRDT</CdtDbtInd>\n        <Sts>BOOK</Sts>\n        <BookgDt>\n          <Dt>2017-07-25</Dt>\n        </BookgDt>\n        <ValDt>\n          <Dt>2017-07-25</Dt>\n        </ValDt>\n        <AcctSvcrRef>P001.01.00.01-110718163809</AcctSvcrRef>\n        <BkTxCd>\n          <Domn>\n            <Cd>PMNT</Cd>\n            <Fmly>\n              <Cd>RCDT</Cd>\n              <SubFmlyCd>VCOM</SubFmlyCd>\n            </Fmly>\n          </Domn>\n        </BkTxCd>\n        <NtryDtls>\n          <Btch>\n            <NbOfTxs>2</NbOfTxs>\n          </Btch>\n          <TxDtls>\n            <Refs>\n              <AcctSvcrRef>P001.01.00.01-110718163809-01</AcctSvcrRef>\n            </Refs>\n            <Amt Ccy="CHF">100</Amt>\n            <CdtDbtInd>CRDT</CdtDbtInd>\n            <BkTxCd>\n              <Domn>\n                <Cd>PMNT</Cd>\n                <Fmly>\n                  <Cd>RCDT</Cd>\n                  <SubFmlyCd>VCOM</SubFmlyCd>\n                </Fmly>\n              </Domn>\n            </BkTxCd>\n            <RmtInf>\n              <Strd>\n                <CdtrRefInf>\n                  <Tp>\n                    <CdOrPrtry>\n                      <Prtry>ISR Reference</Prtry>\n                    </CdOrPrtry>\n                  </Tp>\n                  <Ref>123456789012345678901234567</Ref>\n                </CdtrRefInf>\n              </Strd>\n            </RmtInf>\n          </TxDtls>\n          <TxDtls>\n            <Refs>\n              <AcctSvcrRef>P001.01.00.01-110718163809-02</AcctSvcrRef>\n            </Refs>\n            <Amt Ccy="CHF">45.70</Amt>\n            <CdtDbtInd>CRDT</CdtDbtInd>\n            <BkTxCd>\n              <Domn>\n                <Cd>PMNT</Cd>\n                <Fmly>\n                  <Cd>RCDT</Cd>\n                  <SubFmlyCd>VCOM</SubFmlyCd>\n                </Fmly>\n              </Domn>\n            </BkTxCd>\n            <RmtInf>\n              <Strd>\n                <CdtrRefInf>\n                  <Tp>\n                    <CdOrPrtry>\n                      <Prtry>ISR Reference</Prtry>\n                    </CdOrPrtry>\n                  </Tp>\n                  <Ref>123456000012345678901234567</Ref>\n                </CdtrRefInf>\n              </Strd>\n            </RmtInf>\n          </TxDtls>\n        </NtryDtls>\n      </Ntry>\n      <Ntry>\n        <Amt Ccy="CHF">250.00</Amt>\n        <CdtDbtInd>DBIT</CdtDbtInd>\n        <Sts>BOOK</Sts>\n        <BookgDt>\n          <Dt>2017-07-25</Dt>\n        </BookgDt>\n        <ValDt>\n          <Dt>2017-07-25</Dt>\n        </ValDt>\n        <AcctSvcrRef>P001.01.00.02-110718163809</AcctSvcrRef>\n        <BkTxCd>\n          <Domn>\n            <Cd>PMNT</Cd>\n            <Fmly>\n              <Cd>ICDT</Cd>\n              <SubFmlyCd>AUTT</SubFmlyCd>\n            </Fmly>\n          </Domn>\n        </BkTxCd>\n        <NtryDtls>\n          <TxDtls>\n            <Refs>\n            <AcctSvcrRef>P001.01.00.02-110718163809-01</AcctSvcrRef>\n            </Refs>\n            <Amt Ccy="CHF">250.00</Amt>\n            <CdtDbtInd>DBIT</CdtDbtInd>\n            <BkTxCd>\n              <Domn>\n                <Cd>PMNT</Cd>\n                <Fmly>\n                  <Cd>ICDT</Cd>\n                  <SubFmlyCd>AUTT</SubFmlyCd>\n                </Fmly>\n              </Domn>\n            </BkTxCd>\n          </TxDtls>\n        </NtryDtls>\n      </Ntry>\n    </Stmt>\n  </BkToCstmrStmt>\n</Document>\n',
} as const

export const CardAccountDetailsExampleExample = {
  description: 'Card account details example.\n',
  summary: 'Card account details example 1',
  value: {
    cardAccount: {
      _links: {
        transactions: {
          href: '/v1/card-accounts/3d9a81b3-a47d-4130-8765-a9c0ff861b99/transactions',
        },
      },
      balances: [
        { balanceAmount: { amount: '14355.78', currency: 'EUR' }, balanceType: 'interimBooked' },
        { balanceAmount: { amount: '4175.86', currency: 'EUR' }, balanceType: 'nonInvoiced' },
      ],
      creditLimit: { amount: '15000', currency: 'EUR' },
      currency: 'EUR',
      debitAccounting: true,
      maskedPan: '525412******3241',
      name: 'Main',
      ownerName: 'Heike Mustermann',
      product: 'Basic Credit',
      resourceId: '3d9a81b3-a47d-4130-8765-a9c0ff861b99',
      status: 'enabled',
    },
  },
} as const

export const CardAccountListExample1Example = {
  description: 'Card account list example.\n',
  summary: 'Card account list example 1',
  value: {
    cardAccounts: [
      {
        _links: {
          transactions: {
            href: '/v1/card-accounts/3d9a81b3-a47d-4130-8765-a9c0ff861b99/transactions',
          },
        },
        balances: [
          { balanceAmount: { amount: '14355.78', currency: 'EUR' }, balanceType: 'interimBooked' },
          { balanceAmount: { amount: '4175.86', currency: 'EUR' }, balanceType: 'nonInvoiced' },
        ],
        creditLimit: { amount: '15000', currency: 'EUR' },
        currency: 'EUR',
        maskedPan: '525412******3241',
        name: 'Main',
        product: 'Basic Credit',
        resourceId: '3d9a81b3-a47d-4130-8765-a9c0ff861b99',
        status: 'enabled',
      },
    ],
  },
} as const

export const ConfirmationOfFundsExampleExample = {
  description: 'Request body for a confirmation of funds.',
  value: {
    account: { iban: 'DE23100120020123456789' },
    cardNumber: '12345678901234',
    instructedAmount: { amount: '123', currency: 'EUR' },
  },
} as const

export const ConfirmationOfFundsResponseExampleExample = {
  description: 'Response for a confirmation of funds request.',
  value: { fundsAvailable: 'true' },
} as const

export const ConsentResponseExample1aRedirectExample = {
  description: 'Consent request response in case of a redirect.',
  value: {
    _links: {
      scaRedirect: { href: 'https://www.testbank.com/authentication/1234-wertiq-983' },
      scaStatus: { href: 'v1/consents/1234-wertiq-983/authorisations/123auth567' },
      status: { href: '/v1/consents/1234-wertiq-983/status' },
    },
    consentId: '1234-wertiq-983',
    consentStatus: 'received',
  },
} as const

export const ConsentResponseExample1bRedirectExample = {
  description:
    'Consent request response in case of a redirect with a dedicated start of the authorisation process.',
  value: {
    _links: { startAuthorisation: { href: 'v1/consents/1234-wertiq-983/authorisations' } },
    consentId: '1234-wertiq-983',
    consentStatus: 'received',
  },
} as const

export const ConsentResponseExample2OAuth2Example = {
  description:
    'Response in case of the OAuth2 approach with an implicit generated authorisation resource.',
  value: {
    _links: {
      scaOAuth: { href: 'https://www.testbank.com/oauth/.well-known/oauth-authorization-server' },
      scaStatus: { href: 'v1/consents/1234-wertiq-983/authorisations/123auth567' },
      self: { href: '/v1/consents/1234-wertiq-983' },
    },
    consentId: '1234-wertiq-983',
    consentStatus: 'received',
  },
} as const

export const ConsentResponseExample3DecoupledExample = {
  description: 'Response in case of the decoupled approach.',
  value: {
    _links: {
      startAuthorisationWithPsuIdentification: {
        href: '/v1/consents/1234-wertiq-983/authorisations',
      },
    },
    consentId: '1234-wertiq-983',
    consentStatus: 'received',
  },
} as const

export const ConsentResponseExample4EmbeddedExample = {
  description: 'Response in case of the embedded approach.',
  value: {
    _links: {
      startAuthorisationWithPsuAuthentication: {
        href: '/v1/consents/1234-wertiq-983/authorisations',
      },
    },
    consentId: '1234-wertiq-983',
    consentStatus: 'received',
  },
} as const

export const ConsentStatusResponseExample1Example = {
  description: 'Response for a consent status request.',
  value: { consentStatus: 'valid' },
} as const

export const ConsentsExampleAccountListExample = {
  description: 'Consent on account list of available accounts.',
  value: {
    access: { availableAccounts: 'allAccounts' },
    frequencyPerDay: 1,
    recurringIndicator: 'false',
    validUntil: '2017-08-06',
  },
} as const

export const ConsentsExampleDedicatedAccountsExample = {
  description: 'Consent request on dedicated accounts.',
  value: {
    access: {
      balances: [
        { iban: 'DE40100100103307118608' },
        { currency: 'USD', iban: 'DE02100100109307118603' },
        { iban: 'DE67100100101306118605' },
      ],
      transactions: [{ iban: 'DE40100100103307118608' }, { maskedPan: '123456xxxxxx1234' }],
    },
    frequencyPerDay: 4,
    recurringIndicator: 'true',
    validUntil: '2017-11-01',
  },
} as const

export const ConsentsExampleWithoutAccountsExample = {
  description: 'Consent request on account list or without indication of accounts.',
  value: {
    access: { balances: [], transactions: [] },
    frequencyPerDay: 4,
    recurringIndicator: 'true',
    validUntil: '2017-11-01',
  },
} as const

export const ConsentsInformationResponseExampleExample = {
  description: 'Consent request on account list or without indication of accounts.',
  value: {
    _links: { account: { href: '/v1/accounts' } },
    access: {
      balances: [{ iban: 'DE2310010010123456789' }],
      transactions: [{ iban: 'DE2310010010123456789' }, { pan: '123456xxxxxx3457' }],
    },
    consentStatus: 'valid',
    frequencyPerDay: 4,
    recurringIndicator: 'true',
    validUntil: '2017-11-01',
  },
} as const

export const CreateSigningBasketResponseExample1Example = {
  description: 'Response (always with explicit authorisation start).',
  value: {
    _links: {
      self: { href: '/v1/signing-baskets/1234-basket-567' },
      startAuthorisation: { href: '/v1/signing-baskets/1234-basket-567/authorisations' },
      status: { href: '/v1/signing-baskets/1234-basket-567/status' },
    },
    basketId: '1234-basket-567',
    transactionStatus: 'RCVD',
  },
} as const

export const GetSigningBasketResponseExample1Example = {
  value: { payments: ['1234pay567', '1234pay568', '1234pay888'], transactionStatus: 'ACTC' },
} as const

export const IbanExampleCH01Example = { value: 'CH02100100109307118603' } as const

export const IbanExampleDe01Example = { value: 'DE02100100109307118603' } as const

export const IbanExampleDe02Example = { value: 'DE23100120020123456789' } as const

export const IbanExampleDe03Example = { value: 'DE40100100103307118608' } as const

export const IbanExampleDe04Example = { value: 'DE67100100101306118605' } as const

export const IbanExampleDe05Example = { value: 'DE87200500001234567890' } as const

export const IbanExampleFr01Example = { value: 'FR7612345987650123456789014' } as const

export const IbanExampleNl01Example = { value: 'NL76RABO0359400371' } as const

export const IbanExampleSe01Example = { value: 'SE9412309876543211234567' } as const

export const MaskedPanExampleExample = { value: '123456xxxxxx1234' } as const

export const Pain001001SCTSingleTransactionExample = {
  description: 'A pain.001.001.03 message in case of SCT',
  value:
    '<Document xmlns="urn:iso:std:iso:20022:tech:xsd:pain.001.001.03">\n  <CstmrCdtTrfInitn>\n    <GrpHdr>\n      <MsgId>MIPI-123456789RI-123456789</MsgId>\n      <CreDtTm>2017-02-14T20:23:34.000Z</CreDtTm>\n      <NbOfTxs>1</NbOfTxs>\n      <CtrlSum>123</CtrlSum>\n      <InitgPty>\n        <Nm>PaymentInitiator</Nm>\n        <Id><OrgId><Othr><Id>DE10000000012</Id>\n          <SchmeNm><Prptry>PISP</Prptry></SchmeNm></Othr></OrgId></Id>\n      </InitgPty>\n    </GrpHdr>\n    <PmtInf>\n      <PmtInfId>BIPI-123456789RI-123456789</PmtInfId>\n      <PmtMtd>TRF</PmtMtd>\n      <NbOfTxs>1</NbOfTxs>\n      <CtrlSum>123</CtrlSum>\n      <PmtTpInf><SvcLvl><Cd>SEPA</Cd></SvcLvl></PmtTpInf>\n      <ReqdExctnDt>2017-02-15</ReqdExctnDt>\n      <Dbtr><Nm>PSU Name</Nm></Dbtr>\n      <DbtrAcct><Id><IBAN>DE87200500001234567890</IBAN></Id></DbtrAcct>\n      <ChrgBr>SLEV</ChrgBr>\n      <CdtTrfTxInf>\n        <PmtId><EndToEndId>RI-123456789</EndToEndId></PmtId>\n        <Amt><InstdAmt Ccy="EUR">123</InstdAmt></Amt>\n        <Cdtr><Nm>Merchant123</Nm></Cdtr>\n        <CdtrAcct><Id><IBAN> DE23100120020123456789</IBAN></Id></CdtrAcct>\n        <RmtInf><Ustrd>Ref Number Merchant-123456</Ustrd></RmtInf>\n      </CdtTrfTxInf>\n    </PmtInf>\n  </CstmrCdtTrfInitn>\n</Document>\n',
} as const

export const Pain002001SCTSingleTransactionExample = {
  description: 'A pain.002.001.03 message in case of SCT',
  value:
    '<Document xmlns="urn:iso:std:iso:20022:tech:xsd:pain.002.001.03">\n  <CstmrPmtStsRpt>\n    <GrpHdr>\n      <MsgId>4572457256725689726906</MsgId>\n      <CreDtTm>2017-02-14T20:24:56.021Z</CreDtTm>\n      <DbtrAgt><FinInstnId><BIC>ABCDDEFF</BIC></FinInstnId></DbtrAgt>\n      <CdtrAgt><FinInstnId><BIC>DCBADEFF</BIC></FinInstnId></CdtrAgt>\n    </GrpHdr>\n    <OrgnlGrpInfAndSts>\n      <OrgnlMsgId>MIPI-123456789RI-123456789</OrgnlMsgId>\n      <OrgnlMsgNmId>pain.001.001.03</OrgnlMsgNmId>\n      <OrgnlCreDtTm>2017-02-14T20:23:34.000Z</OrgnlCreDtTm>\n      <OrgnlNbOfTxs>1</OrgnlNbOfTxs>\n      <OrgnlCtrlSum>123</OrgnlCtrlSum>\n      <GrpSts>ACCT</GrpSts>\n    </OrgnlGrpInfAndSts>\n    <OrgnlPmtInfAndSts>\n      <OrgnlPmtInfId>BIPI-123456789RI-123456789</OrgnlPmtInfId>\n      <OrgnlNbOfTxs>1</OrgnlNbOfTxs>\n      <OrgnlCtrlSum>123</OrgnlCtrlSum>\n      <PmtInfSts>ACCT</PmtInfSts>\n    </OrgnlPmtInfAndSts>\n  </CstmrPmtStsRpt>\n</Document>\n',
} as const

export const PaymentInitiationCancelResponse202Example = {
  value: {
    _links: {
      self: { href: '/v1/payments/123456scheduled789' },
      startAuthorisation: { href: '/v1/payments/123456scheduled789/cancellation-authorisations' },
      status: { href: '/v1/payments/123456scheduled789/status' },
    },
    transactionStatus: 'ACTC',
  },
} as const

export const PaymentInitiationExampleJsonDecoupledExample = {
  description:
    'Response in case of the decoupled approach with explicit start of authorisation needed',
  value: {
    _links: {
      self: { href: '/v1/payments/1234-wertiq-983' },
      startAuthorisationWithPsuIdentification: {
        href: '/v1/payments/1234-wertiq-983/authorisations',
      },
    },
    paymentId: '1234-wertiq-983',
    transactionStatus: 'RCVD',
  },
} as const

export const PaymentInitiationExampleJsonEmbeddedExample = {
  description: 'Response in case of the embedded approach with explicit start of authorisation',
  value: {
    _links: {
      self: { href: '/v1/payments/1234-wertiq-983' },
      startAuthenticationWithPsuAuthentication: {
        href: '/v1/payments/1234-wertiq-983/authorisations',
      },
    },
    paymentId: '1234-wertiq-983',
    transactionStatus: 'RCVD',
  },
} as const

export const PaymentInitiationExampleJsonOAuth2Example = {
  description:
    'Response in case of an OAuth2 SCA approach approach with implicitly creating an authorisation sub-resource',
  value: {
    _links: {
      scaOAuth: { href: 'https://www.testbank.com/oauth/.well-known/oauth-authorization-server' },
      scaStatus: { href: '/v1/payments/1234-wertiq-983/authorisations/123auth456' },
      self: { href: '/v1/payments/1234-wertiq-983' },
      status: { href: '/v1/payments/1234-wertiq-983/status' },
    },
    paymentId: '1234-wertiq-983',
    transactionStatus: 'RCVD',
  },
} as const

export const PaymentInitiationExampleJsonRedirectExample = {
  description:
    'Response in case of a redirect with an implicitly created authorisation sub-resource',
  value: {
    _links: {
      scaRedirect: { href: 'https://www.testbank.com/asdfasdfasdf' },
      scaStatus: { href: '/v1/payments/1234-wertiq-983/authorisations/123auth456' },
      self: { href: '/v1/payments/swiss-sepa-credit-transfers/1234-wertiq-983' },
      status: { href: '/v1/payments/1234-wertiq-983/status' },
    },
    paymentId: '1234-wertiq-983',
    transactionStatus: 'RCVD',
  },
} as const

export const PaymentInitiationExampleJsonRedirectExplicitAuthorisationExample = {
  description: 'Response in case of a redirect with an explicit authorisation start',
  value: {
    _links: {
      self: { href: '/v1/payments/1234-wertiq-983' },
      startAuthorisation: { href: '/v1/payments1234-wertiq-983/authorisations' },
      status: { href: '/v1/payments/1234-wertiq-983/status' },
    },
    paymentId: '1234-wertiq-983',
    transactionStatus: 'RCVD',
  },
} as const

export const PaymentInitiationSctBodyBulkPaymentsJsonExample = {
  value: {
    batchBookingPreferred: 'true',
    debtorAccount: { iban: 'DE40100100103307118608' },
    paymentInformationId: 'my-bulk-identification-1234',
    payments: [
      {
        creditorAccount: { iban: 'DE02100100109307118603' },
        creditorName: 'Merchant123',
        'instructedAmount"': { amount: '123.50', currency: 'EUR' },
        remittanceInformationUnstructured: 'Ref Number Merchant 1',
      },
      {
        creditorAccount: { iban: 'FR7612345987650123456789014' },
        creditorName: 'Merchant456',
        'instructedAmount"': { amount: '34.10', currency: 'EUR' },
        remittanceInformationUnstructured: 'Ref Number Merchant 2',
      },
    ],
    requestedExecutionDate: '2018-08-01',
  },
} as const

export const PaymentInitiationSctBodyPaymentsJsonExample = {
  value: {
    creditorAccount: { iban: 'DE02100100109307118603' },
    creditorName: 'Merchant123',
    debtorAccount: { iban: 'DE40100100103307118608' },
    instructedAmount: { amount: '123.50', currency: 'EUR' },
    remittanceInformationUnstructured: 'Ref Number Merchant',
  },
} as const

export const PaymentInitiationSctBodyPeriodicPaymentsJsonExample = {
  value: {
    creditorAccount: { iban: 'DE23100120020123456789' },
    creditorName: 'Merchant123',
    dayOfExecution: '01',
    debtorAccount: { iban: 'DE40100100103307118608' },
    executionRule: 'preceding',
    frequency: 'Monthly',
    instructedAmount: { amount: '123', currency: 'EUR' },
    remittanceInformationUnstructured: 'Ref Number Abonnement',
    startDate: '2018-03-01',
  },
} as const

export const PaymentInitiationStatusResponseJsonExtendedExample = {
  value: '{\n  "transactionStatus": "ACCP",\n  "scaStatus": "received"\n}\n',
} as const

export const PaymentInitiationStatusResponseJsonSimpleExample = {
  value: { transactionStatus: 'ACCP' },
} as const

export const PaymentInitiationDomesticSwissCreditTransfersIsrJson1Example = {
  value: {
    creditorAccount: { otherAccountIdentification: '010391391' },
    creditorAddress: {
      buildingNumber: '1',
      country: 'CH',
      postCode: '9300',
      streetName: 'Kundenstrasse',
      townName: 'Wittenbach',
    },
    creditorName: 'Kunde 1',
    debtorAccount: { iban: 'CH2781412000006944106' },
    debtorAgent: { bic: 'KBTGCH22XXX' },
    debtorName: 'Example Isrone',
    endToEndIdentification: '54947df80e9e4471a2f99af509fb5889',
    instructedAmount: { amount: '1000.00', currency: 'CHF' },
    remittanceInformationStructured: '210000000003139471430009017',
    requestedExecutionDate: '2019-10-22',
  },
} as const

export const PaymentInitiationDomesticSwissCreditTransfersIsrJson2Example = {
  value: {
    creditorAccount: { otherAccountIdentification: '010391391' },
    creditorAddress: {
      buildingNumber: '1',
      postCode: '9300',
      streetName: 'Kundenstrasse',
      townName: 'Wittenbach',
    },
    creditorName: 'Kunde 1',
    debtorAccount: { iban: 'CH0900784152046193205' },
    debtorAgent: { bic: 'KBTGCH22XXX' },
    debtorName: 'Example Isrtwo',
    endToEndIdentification: '54947df80e9e4471a2f99af509fb5889',
    instructedAmount: { amount: '1000.00', currency: 'EUR' },
    remittanceInformationStructured: '210000000003139471430009017',
    requestedExecutionDate: '2019-10-22',
  },
} as const

export const PaymentInitiationDomesticSwissCreditTransfersQrJson1Example = {
  value: {
    creditorAccount: { iban: 'CH3630005200123456789' },
    creditorAddress: {
      buildingNumber: '1',
      country: 'CH',
      postCode: '9300',
      streetName: 'Kundenstrasse',
      townName: 'Wittenbach',
    },
    creditorName: 'Kunde 1',
    debtorAccount: { iban: 'CH900025425440020003X' },
    debtorAgent: { bic: 'UBSWCHZH90A' },
    debtorName: 'Example Qrone',
    endToEndIdentification: '8ff86bf0908a4b5f99a582220bbe0033',
    instructedAmount: { amount: '100.00', currency: 'CHF' },
    remittanceInformationStructured: {
      SCORorQRRorIPI: 'QRR',
      reference: '000000000000000000000000011',
    },
    requestedExecutionDate: '2019-10-22',
  },
} as const

export const PaymentInitiationDomesticSwissCreditTransfersJson1Example = {
  value: {
    creditorAccount: { iban: 'CH450021721745521840J' },
    creditorAddress: {
      country: 'CH',
      postCode: '2501',
      streetName: 'Rue de la gare',
      townName: 'Biel',
    },
    creditorAgent: { bic: 'UBSWCHZH82P' },
    creditorName: 'Kunde 2',
    debtorAccount: { iban: 'CH2781412000006944106' },
    debtorAgent: { bic: 'RAIFCH22E12' },
    debtorName: 'Example Swissone',
    endToEndIdentification: '54947df80e9e4471a2f99af509fb5889',
    instructedAmount: { amount: '4000.00', currency: 'CHF' },
    requestedExecutionDate: '2019-10-22',
  },
} as const

export const PaymentInitiationDomesticSwissCreditTransfersJson2Example = {
  value: {
    creditorAccount: { iban: 'CH5309000000800053446' },
    creditorAddress: {
      country: 'CH',
      postCode: '2501',
      streetName: 'Rue de la gare',
      townName: 'Biel/Bienne',
    },
    creditorAgent: { bic: 'POFICHBEXXX' },
    creditorName: 'Kunde 2',
    debtorAccount: { iban: 'CH0900784152046193205' },
    debtorAgent: { bic: 'KBTGCH22XXX' },
    debtorName: 'Example Swisstwo',
    endToEndIdentification: '54947df80e9e4471a2f99af509fb5889',
    instructedAmount: { amount: '4000.00', currency: 'EUR' },
    requestedExecutionDate: '2019-10-22',
  },
} as const

export const PaymentInitiationDomesticSwissForeignCreditTransfersJson1Example = {
  value: {
    creditorAccount: { iban: 'CH450021721745521840J' },
    creditorAddress: {
      buildingNumber: '1',
      country: 'CH',
      postCode: '2501',
      streetName: 'Rue de la gare',
      townName: 'Biel/Bienne',
    },
    creditorAgent: { bic: 'UBSWCHZH82P' },
    creditorName: 'Kunde 2',
    debtorAccount: { iban: 'CH2781412000006944106' },
    debtorAgent: { bic: 'RAIFCH22E12' },
    debtorName: 'Example Swissforeignone',
    endToEndIdentification: '54947df80e9e4471a2f99af509fb5889',
    instructedAmount: { amount: '5000.00', currency: 'USD' },
    requestedExecutionDate: '2019-10-22',
  },
} as const

export const PaymentInitiationDomesticSwissForeignCreditTransfersJson2Example = {
  value: {
    creditorAccount: { iban: 'CH5309000000800053446' },
    creditorAddress: {
      country: 'CH',
      postCode: '2501',
      streetName: 'Rue de la gare',
      townName: 'Biel/Bienne',
    },
    creditorAgent: { bic: 'POFICHBEXXX' },
    creditorName: 'Kunde 2',
    debtorAccount: { iban: 'CH0900784152046193205' },
    debtorAgent: { bic: 'KBTGCH22XXX' },
    debtorName: 'Example Swissforeigntwo',
    endToEndIdentification: '54947df80e9e4471a2f99af509fb5889',
    instructedAmount: { amount: '4000.00', currency: 'USD' },
    requestedExecutionDate: '2019-10-22',
  },
} as const

export const PaymentInitiationSwissCrossBorderCreditTransfersJson1Example = {
  value: {
    chargeBearer: 'SHAR',
    creditorAccount: { otherAccountIdentification: '474-8512-007' },
    creditorAddress: { addressLine1: 'Timesquare', addressLine2: '10036 New York', country: 'US' },
    creditorAgent: {
      address: { country: 'US', postCode: '10036', streetName: 'Timesquare', townName: 'New York' },
      name: 'US Bank',
    },
    creditorName: 'Max Mueller',
    debtorAccount: { iban: 'CH0900784152046193205' },
    debtorAgent: { bic: 'KBTGCH22XXX' },
    debtorName: 'Example Crossborderone',
    endToEndIdentification: '54947df80e9e4471a2f99af509fb5889',
    instructedAmount: { amount: '6000.00', currency: 'USD' },
    requestedExecutionDate: '2019-10-22',
  },
} as const

export const PaymentInitiationSwissCrossBorderCreditTransfersJson2Example = {
  value: {
    chargeBearer: 'SHAR',
    creditorAccount: { iban: 'DE80690700240048159800' },
    creditorAddress: {
      country: 'DE',
      postCode: '80036',
      streetName: 'Rosenauweg',
      townName: 'Muenchen',
    },
    creditorAgent: { bic: 'DEUTDEDB690' },
    creditorName: 'Kunde 3',
    debtorAccount: { iban: 'CH2781412000006944106' },
    debtorAgent: { bic: 'RAIFCH22E12' },
    debtorName: 'Example Crossbordertwo',
    endToEndIdentification: '54947df80e9e4471a2f99af509fb5889',
    instructedAmount: { amount: '6000.00', currency: 'GBP' },
    requestedExecutionDate: '2019-10-22',
  },
} as const

export const PaymentInitiationSwissSepaCreditTransfersJson1Example = {
  value: {
    chargeBearer: 'SLEV',
    creditorAccount: { iban: 'DE80690700240048159800' },
    creditorAddress: {
      country: 'DE',
      postCode: '80036',
      streetName: 'Rosenauweg',
      townName: 'Muenchen',
    },
    creditorName: 'Kunde 3',
    debtorAccount: { iban: 'CH2781412000006944106' },
    debtorAgent: { bic: 'RAIFCH22E12' },
    debtorName: 'Example Sepaone',
    endToEndIdentification: '54947df80e9e4471a2f99af509fb5889',
    instructedAmount: { amount: '5000.00', currency: 'EUR' },
    requestedExecutionDate: '2019-10-22',
    serviceLevel: 'SEPA',
  },
} as const

export const PaymentInitiationSwissSepaCreditTransfersJson2Example = {
  value: {
    chargeBearer: 'SLEV',
    creditorAccount: { iban: 'DE80690700240048159800' },
    creditorAddress: {
      country: 'DE',
      postCode: '80036',
      streetName: 'Rosenauweg',
      townName: 'Muenchen',
    },
    creditorAgent: { bic: 'DEUTDEDB690' },
    creditorName: 'Kunde 3',
    debtorAccount: { iban: 'CH6309000000250097798' },
    debtorAgent: { bic: 'POFICHBEXXX' },
    debtorName: 'Example Sepatwo',
    endToEndIdentification: '54947df80e9e4471a2f99af509fb5889',
    instructedAmount: { amount: '5000.00', currency: 'EUR' },
    requestedExecutionDate: '2019-10-22',
    serviceLevel: 'SEPA',
  },
} as const

export const SelectPsuAuthenticationMethodExampleEmbeddedExample = {
  description: 'Select PSU authentication method request body for the embedded approach.',
  value: { authenticationMethodId: 'myAuthenticationID' },
} as const

export const SelectPsuAuthenticationMethodResponseExampleEmbeddedPaymentsExample = {
  description:
    'Response of a select PSU authentication method payment initiation request for the embedded approach',
  value: {
    _links: {
      authoriseTransaction: { href: '/v1/payments/1234-wertiq-983/authorisations/123auth456' },
    },
    challengeData: { otpFormat: 'integer', otpMaxLength: '6' },
    chosenScaMethod: {
      authenticationMethodId: 'myAuthenticationID',
      authenticationType: 'SMS_OTP',
    },
    scaStatus: 'scaMethodSelected',
  },
} as const

export const SigningBasketExampleExample = {
  description: 'JSON Body of a signing basket request',
  value: { paymentIds: ['123qwert456789', '12345qwert7899'] },
} as const

export const StartScaProcessResponseExample1Example = {
  value: {
    _links: { scaStatus: { href: '/v1/payments/qwer3456tzui7890/authorisations/123auth456' } },
    authorisationId: '123auth456',
    psuMessage: 'Please use your BankApp for transaction Authorisation.',
    scaStatus: 'received',
  },
} as const

export const TransactionAuthorisationExampleEmbeddedExample = {
  description: 'Transaction authorisation request body for the embedded approach.',
  value: { scaAuthenticationData: '123456' },
} as const

export const TransactionAuthorisationResponseExampleExample = {
  description: 'Response of a Transaction Authorisation request for the embedded approach.',
  value: { scaStatus: 'finalised' },
} as const

export const TransactionDetailsExampleExample = {
  description: 'Example for transaction details.',
  value: {
    transactionsDetails: {
      bankTransactionCode: 'PMNT-RDDT-ESDD',
      bookingDate: '2017-10-25',
      creditorAccount: { iban: 'DE67100100101306118605' },
      creditorName: 'John Miles',
      mandateId: 'Mandate-2018-04-20-1234',
      remittanceInformationUnstructured: 'Example 1',
      transactionAmount: { amount: '-256.67', currency: 'EUR' },
      transactionId: '1234567',
      valueDate: '2017-10-26',
    },
  },
} as const

export const TransactionsExample1RegularAccountJsonExample = {
  description: 'Response in JSON format for an access on a regular account.',
  value: {
    account: { iban: 'DE2310010010123456788' },
    transactions: {
      _links: { account: { href: '/v1/accounts/3dc3d5b3-7023-4848-9853-f5400a64e80f' } },
      booked: [
        {
          bookingDate: '2017-10-25',
          creditorAccount: { iban: 'DE67100100101306118605' },
          creditorName: 'John Miles',
          remittanceInformationUnstructured: 'Example 1',
          transactionAmount: { amount: '256.67', currency: 'EUR' },
          transactionId: '1234567',
          valueDate: '2017-10-26',
        },
        {
          bookingDate: '2017-10-25',
          debtorAccount: { iban: 'NL76RABO0359400371' },
          debtorName: 'Paul Simpson',
          remittanceInformationUnstructured: 'Example 2',
          transactionAmount: { amount: '343.01', currency: 'EUR' },
          transactionId: '1234568',
          valueDate: '2017-10-26',
        },
      ],
      pending: [
        {
          creditorAccount: { iban: 'FR7612345987650123456789014' },
          creditorName: 'Claude Renault',
          remittanceInformationUnstructured: 'Example 3',
          transactionAmount: { amount: '-100.03', currency: 'EUR' },
          transactionId: '1234569',
          valueDate: '2017-10-26',
        },
      ],
    },
  },
} as const

export const TransactionsExample2DownloadJsonExample = {
  description: 'Response in case of huge data amount as a download.',
  value: {
    _links: {
      download: { href: 'www.test-api.com/xs2a/v1/accounts/12345678999/transactions/download/' },
    },
  },
} as const

export const TransactionsExample3MulticurrencyAccountJsonExample = {
  description:
    'Response in JSON format for an access on a multicurrency account on aggregation level',
  value: {
    account: { iban: 'DE40100100103307118608' },
    transactions: {
      _links: { account: { href: '/v1/accounts/3dc3d5b3-7023-4848-9853-f5400a64e80f' } },
      booked: [
        {
          bookingDate: '2017-10-25',
          creditorAccount: { iban: 'DE67100100101306118605' },
          creditorName: 'John Miles',
          remittanceInformationUnstructured: 'Example 1',
          transactionAmount: { amount: '-256.67', currency: 'EUR' },
          transactionId: '1234567',
          valueDate: '2017-10-26',
        },
        {
          bookingDate: '2017-10-25',
          debtorAccount: { iban: 'NL76RABO0359400371' },
          debtorName: 'Paul Simpson',
          remittanceInformationUnstructured: 'Example 2',
          transactionAmount: { amount: '343.01', currency: 'EUR' },
          transactionId: '1234568',
          valueDate: '2017-10-26',
        },
        {
          bookingDate: '2017-10-25',
          debtorAccount: { iban: 'SE9412309876543211234567' },
          debtorName: 'Pepe Martin',
          remittanceInformationUnstructured: 'Example 3',
          transactionAmount: { amount: '100', currency: 'USD' },
          transactionId: '1234569',
          valueDate: '2017-10-26',
        },
      ],
      pending: [
        {
          creditorAccount: { iban: 'FR7612345987650123456789014' },
          creditorName: 'Claude Renault',
          remittanceInformationUnstructured: 'Example 4',
          transactionAmount: { amount: '-100.03', currency: 'EUR' },
          transactionId: '1234570',
          valueDate: '2017-10-26',
        },
      ],
    },
  },
} as const

export const TransactionsExampleCHMulticurrencyAccountJsonExample = {
  description: 'Response in JSON format for an access on a swiss account on aggregation level',
  value: {
    account: { iban: 'CH2808397020020195606' },
    transactions: {
      _links: { account: { href: '/v1/accounts/3dc3d5b3-7023-4848-9853-f5400a64e80f' } },
      booked: [
        {
          debtorAccount: { bban: '01-43884-8' },
          debtorName: 'Ricardo Schweiz',
          instructedAmount: { amount: '123.50', currency: 'CHF' },
          remittanceInformationStructured: '15 00011 23456 78901 23456 78901',
          transactionId: '1234573',
        },
        {
          bookingDate: '2019-05-29',
          debtorAccount: { iban: 'CH9109000000400018554' },
          debtorName: 'GlC<ckskette',
          remittanceInformationUnstructured: 'FC<r Ferien im Oberland.',
          transactionAmount: { amount: '123.45', currency: 'CHF' },
          transactionId: '1234571',
          valueDate: '2019-05-30',
        },
        {
          bookingDate: '2019-05-29',
          debtorAccount: { iban: 'CH8209000000100150006' },
          debtorName: 'Stiftung Denk an mich',
          remittanceInformationUnstructured: 'FC<r Yemen.',
          transactionAmount: { amount: '234.55', currency: 'CHF' },
          transactionId: '1234572',
          valueDate: '2019-05-30',
        },
        {
          bookingDate: '2017-10-25',
          creditorAccount: { iban: 'DE67100100101306118605' },
          creditorName: 'John Miles',
          remittanceInformationUnstructured: 'Example 1',
          transactionAmount: { amount: '-256.67', currency: 'EUR' },
          transactionId: '1234567',
          valueDate: '2017-10-26',
        },
        {
          bookingDate: '2017-10-25',
          debtorAccount: { iban: 'NL76RABO0359400371' },
          debtorName: 'Paul Simpson',
          remittanceInformationUnstructured: 'Example 2',
          transactionAmount: { amount: '343.01', currency: 'EUR' },
          transactionId: '1234568',
          valueDate: '2017-10-26',
        },
        {
          bookingDate: '2017-10-25',
          debtorAccount: { iban: 'SE9412309876543211234567' },
          debtorName: 'Pepe Martin',
          remittanceInformationUnstructured: 'Example 3',
          transactionAmount: { amount: '100', currency: 'USD' },
          transactionId: '1234569',
          valueDate: '2017-10-26',
        },
      ],
      pending: [
        {
          creditorAccount: { iban: 'FR7612345987650123456789014' },
          creditorName: 'Claude Renault',
          remittanceInformationUnstructured: 'Example 4',
          transactionAmount: { amount: '-100.03', currency: 'EUR' },
          transactionId: '1234570',
          valueDate: '2017-10-26',
        },
      ],
    },
  },
} as const

export const UpdatePsuAuthenticationExampleEmbeddedExample = {
  description: 'Update PSU authentication request body for the embedded approach.',
  value: { psuData: { password: 'start12' } },
} as const

export const UpdatePsuAuthenticationResponseExampleEmbeddedPaymentsExample = {
  description:
    'Response of an update PSU authentication for a consent request for the embedded approach.',
  value: {
    _links: {
      authoriseTransaction: { href: '/v1/payments/1234-wertiq-983/authorisations/123auth456' },
    },
    scaStatus: 'psuAuthenticated',
  },
} as const

export const UpdatePsuIdentificationResponseExampleDecoupledPaymentsExample = {
  description:
    'Response of an update PSU identification for a payment initiation request for the decoupled approach.',
  value: {
    _links: { scaStatus: { href: '/v1/payments/qwer3456tzui7890/authorisations/123auth456' } },
    psuMessage: 'Please use your BankApp for transaction Authorisation.',
    scatransactionStatus: 'psuIdentified',
  },
} as const

export const UuidExampleExample = { value: '99391c7e-ad88-49ec-a2ad-99ddcb1f7721' } as const
