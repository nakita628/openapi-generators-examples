import { Type, type Static } from 'typebox'

export const AddressSchema = Type.Object(
  {
    city: Type.Optional(Type.String()),
    countryCode: Type.Optional(Type.String()),
    postalCode: Type.Optional(Type.String()),
    stateOrProvince: Type.Optional(Type.String()),
    streetAddress: Type.Optional(Type.String()),
    streetAddress2: Type.Optional(Type.String()),
  },
  { ref: 'Address', additionalProperties: false },
)

export type Address = Static<typeof AddressSchema>

export const AssignTerminalsRequestSchema = Type.Object(
  {
    companyAccount: Type.String({
      description:
        'Your company account. To return terminals to the company inventory, specify only this parameter and the `terminals`.',
    }),
    merchantAccount: Type.Optional(
      Type.String({
        description:
          'Name of the merchant account. Specify this parameter to assign terminals to this merchant account or to a store under this merchant account.',
      }),
    ),
    merchantInventory: Type.Optional(
      Type.Boolean({
        description:
          'Boolean that indicates if you are assigning the terminals to the merchant inventory. Do not use when assigning terminals to a store. Required when assigning the terminal to a merchant account.\n\n- Set this to **true** to assign the terminals to the merchant inventory. This also means that the terminals cannot be boarded.\n\n- Set this to **false** to assign the terminals to the merchant account as in-store terminals. This makes the terminals ready to be boarded and to process payments through the specified merchant account.',
      }),
    ),
    store: Type.Optional(
      Type.String({
        description: 'The store code of the store that you want to assign the terminals to.',
      }),
    ),
    terminals: Type.Array(Type.String(), {
      description:
        'Array containing a list of terminal IDs that you want to assign or reassign to the merchant account or store, or that you want to return to the company inventory.\n\nFor example, `["V400m-324689776","P400Plus-329127412"]`.',
    }),
  },
  { ref: 'AssignTerminalsRequest', additionalProperties: false },
)

export type AssignTerminalsRequest = Static<typeof AssignTerminalsRequestSchema>

export const AssignTerminalsResponseSchema = Type.Object(
  {
    results: Type.Record(Type.String(), Type.String(), {
      description:
        'Array that returns a list of the terminals, and for each terminal the result of assigning it to an account or store.\n\nThe results can be: \n\n - `Done`: The terminal has been assigned.\n\n - `AssignmentScheduled`: The terminal will be assigned asynschronously.\n\n - `RemoveConfigScheduled`: The terminal was previously assigned and boarded. Wait for the terminal to synchronize with the Adyen platform. For more information, refer to [Reassigning boarded terminals](https://docs.adyen.com/point-of-sale/managing-terminals/assign-terminals#reassign-boarded-terminals).\n\n - `Error`: There was an error when assigning the terminal. ',
    }),
  },
  { ref: 'AssignTerminalsResponse', additionalProperties: false },
)

export type AssignTerminalsResponse = Static<typeof AssignTerminalsResponseSchema>

export const FindTerminalRequestSchema = Type.Object(
  {
    terminal: Type.String({
      description:
        'The unique terminal ID in the format `[Device model]-[Serial number]`. \n\nFor example, **V400m-324689776**.',
    }),
  },
  { ref: 'FindTerminalRequest', additionalProperties: false },
)

export type FindTerminalRequest = Static<typeof FindTerminalRequestSchema>

export const FindTerminalResponseSchema = Type.Object(
  {
    companyAccount: Type.String({
      description:
        'The company account that the terminal is associated with. If this is the only account level shown in the response, the terminal is assigned to the inventory of the company account.',
    }),
    merchantAccount: Type.Optional(
      Type.String({
        description:
          "The merchant account that the terminal is associated with. If the response doesn't contain a `store` the terminal is assigned to this merchant account.",
      }),
    ),
    merchantInventory: Type.Optional(
      Type.Boolean({
        description:
          'Boolean that indicates if the terminal is assigned to the merchant inventory. This is returned when the terminal is assigned to a merchant account.\n\n- If **true**, this indicates that the terminal is in the merchant inventory. This also means that the terminal cannot be boarded.\n\n- If **false**, this indicates that the terminal is assigned to the merchant account as an in-store terminal. This means that the terminal is ready to be boarded, or is already boarded.',
      }),
    ),
    store: Type.Optional(
      Type.String({ description: 'The store code of the store that the terminal is assigned to.' }),
    ),
    terminal: Type.String({ description: 'The unique terminal ID.' }),
  },
  { ref: 'FindTerminalResponse', additionalProperties: false },
)

export type FindTerminalResponse = Static<typeof FindTerminalResponseSchema>

export const GetStoresUnderAccountRequestSchema = Type.Object(
  {
    companyAccount: Type.String({
      description:
        'The company account. If you only specify this parameter, the response includes the stores of all merchant accounts that are associated with the company account.',
    }),
    merchantAccount: Type.Optional(
      Type.String({
        description:
          'The merchant account. With this parameter, the response only includes the stores of the specified merchant account.',
      }),
    ),
  },
  { ref: 'GetStoresUnderAccountRequest', additionalProperties: false },
)

export type GetStoresUnderAccountRequest = Static<typeof GetStoresUnderAccountRequestSchema>

export const StoreSchema = Type.Object(
  {
    address: Type.Optional(AddressSchema),
    description: Type.Optional(Type.String({ description: 'The description of the store.' })),
    inStoreTerminals: Type.Optional(
      Type.Array(Type.String(), { description: 'The list of terminals assigned to the store.' }),
    ),
    merchantAccountCode: Type.Optional(
      Type.String({ description: 'The code of the merchant account.' }),
    ),
    status: Type.Optional(
      Type.String({
        description:
          'The status of the store:\n\n- `PreActive`: the store has been created, but not yet activated. \n\n- `Active`: the store has been activated. This means you can process payments for this store. \n\n- `Inactive`: the store is currently not active. \n\n- `InactiveWithModifications`: the store is currently not active, but payment modifications such as refunds are possible. \n\n- `Closed`: the store has been closed. ',
      }),
    ),
    store: Type.String({ description: 'The code of the store.' }),
  },
  { ref: 'Store', additionalProperties: false },
)

export type Store = Static<typeof StoreSchema>

export const GetStoresUnderAccountResponseSchema = Type.Object(
  {
    stores: Type.Optional(
      Type.Array(StoreSchema, {
        description:
          'Array that returns a list of all stores for the specified merchant account, or for all merchant accounts under the company account.',
      }),
    ),
  },
  { ref: 'GetStoresUnderAccountResponse', additionalProperties: false },
)

export type GetStoresUnderAccountResponse = Static<typeof GetStoresUnderAccountResponseSchema>

export const GetTerminalDetailsRequestSchema = Type.Object(
  {
    terminal: Type.String({
      description:
        'The unique terminal ID in the format `[Device model]-[Serial number]`. \n\nFor example, **V400m-324689776**.',
    }),
  },
  { ref: 'GetTerminalDetailsRequest', additionalProperties: false },
)

export type GetTerminalDetailsRequest = Static<typeof GetTerminalDetailsRequestSchema>

export const GetTerminalDetailsResponseSchema = Type.Object(
  {
    bluetoothIp: Type.Optional(
      Type.String({ description: 'The Bluetooth IP address of the terminal.' }),
    ),
    bluetoothMac: Type.Optional(
      Type.String({ description: 'The Bluetooth MAC address of the terminal.' }),
    ),
    companyAccount: Type.String({
      description:
        'The company account that the terminal is associated with. If this is the only account level shown in the response, the terminal is assigned to the inventory of the company account.',
    }),
    country: Type.Optional(Type.String({ description: 'The country where the terminal is used.' })),
    deviceModel: Type.Optional(Type.String({ description: 'The model name of the terminal.' })),
    dhcpEnabled: Type.Optional(
      Type.Boolean({
        description:
          'Indicates whether assigning IP addresses through a DHCP server is enabled on the terminal.',
      }),
    ),
    displayLabel: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The label shown on the status bar of the display. This label (if any) is specified in your Customer Area.',
        }),
        Type.Null(),
      ]),
    ),
    ethernetIp: Type.Optional(
      Type.Union([
        Type.String({ description: "The terminal's IP address in your Ethernet network." }),
        Type.Null(),
      ]),
    ),
    ethernetMac: Type.Optional(
      Type.Union([
        Type.String({ description: "The terminal's MAC address in your Ethernet network." }),
        Type.Null(),
      ]),
    ),
    firmwareVersion: Type.Optional(
      Type.String({ description: 'The software release currently in use on the terminal.' }),
    ),
    iccid: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The integrated circuit card identifier (ICCID) of the SIM card in the terminal.',
        }),
        Type.Null(),
      ]),
    ),
    lastActivityDateTime: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'Date and time of the last activity on the terminal. Not included when the last activity was more than 14 days ago.',
        }),
        Type.Null(),
      ]),
    ),
    lastTransactionDateTime: Type.Optional(
      Type.Union([
        Type.String({
          format: 'date-time',
          description:
            'Date and time of the last transaction on the terminal. Not included when the last transaction was more than 14 days ago.',
        }),
        Type.Null(),
      ]),
    ),
    linkNegotiation: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'The Ethernet link negotiation that the terminal uses: \n\n- `auto`: Auto-negotiation\n\n- `100full`: 100 Mbps full duplex',
        }),
        Type.Null(),
      ]),
    ),
    merchantAccount: Type.Optional(
      Type.String({
        description:
          "The merchant account that the terminal is associated with. If the response doesn't contain a `store` the terminal is assigned to this merchant account.",
      }),
    ),
    merchantInventory: Type.Optional(
      Type.Boolean({
        description:
          'Boolean that indicates if the terminal is assigned to the merchant inventory. This is returned when the terminal is assigned to a merchant account.\n\n- If **true**, this indicates that the terminal is in the merchant inventory. This also means that the terminal cannot be boarded.\n\n- If **false**, this indicates that the terminal is assigned to the merchant account as an in-store terminal. This means that the terminal is ready to be boarded, or is already boarded.',
      }),
    ),
    permanentTerminalId: Type.Optional(Type.String({ description: 'The permanent terminal ID.' })),
    serialNumber: Type.Optional(Type.String({ description: 'The serial number of the terminal.' })),
    simStatus: Type.Optional(
      Type.Union([
        Type.String({
          description:
            'On a terminal that supports 3G or 4G connectivity, indicates the status of the SIM card in the terminal: ACTIVE or INVENTORY.',
        }),
        Type.Null(),
      ]),
    ),
    store: Type.Optional(
      Type.String({ description: 'The store code of the store that the terminal is assigned to.' }),
    ),
    storeDetails: Type.Optional(StoreSchema),
    terminal: Type.String({ description: 'The unique terminal ID.' }),
    terminalStatus: Type.Optional(
      Type.Union(
        [
          Type.Literal('OnlineLast1Day'),
          Type.Literal('OnlineLast2Days'),
          Type.Literal('OnlineLast3Days'),
          Type.Literal('OnlineLast4Days'),
          Type.Literal('OnlineLast5Days'),
          Type.Literal('OnlineLast6Days'),
          Type.Literal('OnlineLast7Days'),
          Type.Literal('OnlineToday'),
          Type.Literal('ReAssignToInventoryPending'),
          Type.Literal('ReAssignToMerchantInventoryPending'),
          Type.Literal('ReAssignToStorePending'),
          Type.Literal('SwitchedOff'),
        ],
        {
          description:
            'The status of the terminal: \n\n- `OnlineToday`, `OnlineLast1Day`, `OnlineLast2Days` etcetera to `OnlineLast7Days`: Indicates when in the past week the terminal was last online. \n\n- `SwitchedOff`: Indicates it was more than a week ago that the terminal was last online. \n\n- `ReAssignToInventoryPending`, `ReAssignToStorePending`, `ReAssignToMerchantInventoryPending`: Indicates the terminal is scheduled to be reassigned.',
        },
      ),
    ),
    wifiIp: Type.Optional(
      Type.String({ description: "The terminal's IP address in your Wi-Fi network." }),
    ),
    wifiMac: Type.Optional(
      Type.String({ description: "The terminal's MAC address in your Wi-Fi network." }),
    ),
  },
  { ref: 'GetTerminalDetailsResponse', additionalProperties: false },
)

export type GetTerminalDetailsResponse = Static<typeof GetTerminalDetailsResponseSchema>

export const GetTerminalsUnderAccountRequestSchema = Type.Object(
  {
    companyAccount: Type.String({
      description:
        'Your company account. If you only specify this parameter, the response includes all terminals at all account levels.',
    }),
    merchantAccount: Type.Optional(
      Type.String({
        description:
          "The merchant account. This is required if you are retrieving the terminals assigned to a store.If you don't specify a `store` the response includes the terminals assigned to the specified merchant account and the terminals assigned to the stores under this merchant account.",
      }),
    ),
    store: Type.Optional(
      Type.String({
        description:
          'The store code of the store. With this parameter, the response only includes the terminals assigned to the specified store.',
      }),
    ),
  },
  { ref: 'GetTerminalsUnderAccountRequest', additionalProperties: false },
)

export type GetTerminalsUnderAccountRequest = Static<typeof GetTerminalsUnderAccountRequestSchema>

export const MerchantAccountSchema = Type.Object(
  {
    inStoreTerminals: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'List of terminals assigned to this merchant account as in-store terminals. This means that the terminal is ready to be boarded, or is already boarded.',
      }),
    ),
    inventoryTerminals: Type.Optional(
      Type.Array(Type.String(), {
        description: 'List of terminals assigned to the inventory of this merchant account.',
      }),
    ),
    merchantAccount: Type.String({ description: 'The merchant account.' }),
    stores: Type.Optional(
      Type.Array(StoreSchema, { description: 'Array of stores under this merchant account.' }),
    ),
  },
  { ref: 'MerchantAccount', additionalProperties: false },
)

export type MerchantAccount = Static<typeof MerchantAccountSchema>

export const GetTerminalsUnderAccountResponseSchema = Type.Object(
  {
    companyAccount: Type.String({ description: 'Your company account.' }),
    inventoryTerminals: Type.Optional(
      Type.Array(Type.String(), {
        description:
          'Array that returns a list of all terminals that are in the inventory of the company account.',
      }),
    ),
    merchantAccounts: Type.Optional(
      Type.Array(MerchantAccountSchema, {
        description:
          'Array that returns a list of all merchant accounts belonging to the company account.',
      }),
    ),
  },
  { ref: 'GetTerminalsUnderAccountResponse', additionalProperties: false },
)

export type GetTerminalsUnderAccountResponse = Static<typeof GetTerminalsUnderAccountResponseSchema>

export const ServiceErrorSchema = Type.Object(
  {
    errorCode: Type.Optional(
      Type.String({ description: 'The error code mapped to the error message.' }),
    ),
    errorType: Type.Optional(Type.String({ description: 'The category of the error.' })),
    message: Type.Optional(Type.String({ description: 'A short explanation of the issue.' })),
    pspReference: Type.Optional(Type.String({ description: 'The PSP reference of the payment.' })),
    status: Type.Optional(Type.Integer({ description: 'The HTTP response status.' })),
  },
  { ref: 'ServiceError', additionalProperties: false },
)

export type ServiceError = Static<typeof ServiceErrorSchema>

export const ApiKeyAuthSecurityScheme = { in: 'header', name: 'X-API-Key', type: 'apiKey' }
export const BasicAuthSecurityScheme = { scheme: 'basic', type: 'http' }

export const Generic400Example = {
  summary: 'Response code 400. Bad request.',
  value: {
    status: 400,
    errorCode: '702',
    message: 'Problem reading or understanding the request.',
    errorType: 'validation',
  },
}
export const Generic403Example = {
  summary: 'Response code 403. Forbidden.',
  value: {
    status: 403,
    errorCode: '010',
    message: 'Insufficient permissions to process the request.',
    errorType: 'security',
  },
}
export const Generic422Example = {
  summary: 'Response code 422. Unprocessable entity.',
  value: {
    status: 422,
    errorCode: '901',
    message: 'Request validation error.',
    errorType: 'validation',
  },
}
export const Generic500Example = {
  summary: 'Response code 500. Internal server error.',
  value: {
    status: 500,
    errorCode: '000',
    message: 'The server could not process the request.',
    errorType: 'internal',
  },
}
export const PostAssignTerminalsAssignTerminalCompanyExample = {
  summary: 'Assign a terminal to the company inventory',
  description: 'Assign one or more terminals to the inventory of the company account.',
  value: { companyAccount: 'YOUR_COMPANY_ACCOUNT', terminals: ['P400Plus-275479597'] },
}
export const PostAssignTerminalsAssignTerminalCompany200Example = {
  summary: "Example response for request 'assignTerminalCompany'",
  value: { results: { 'P400Plus-275479597': 'RemoveConfigScheduled' } },
}
export const PostAssignTerminalsAssignTerminalMerchantExample = {
  summary: 'Assign a terminal to the inventory of a merchant account',
  description: 'Assign one or more terminals to the inventory of the merchant account.',
  value: {
    companyAccount: 'YOUR_COMPANY_ACCOUNT',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    merchantInventory: true,
    terminals: ['P400Plus-275479597'],
  },
}
export const PostAssignTerminalsAssignTerminalMerchant200Example = {
  summary: "Example response for request 'assignTerminalMerchant'",
  value: { results: { 'P400Plus-275479597': 'RemoveConfigScheduled' } },
}
export const PostAssignTerminalsAssignTerminalStoreExample = {
  summary: 'Assign a terminal to a store',
  description: 'Assign one or more terminals to the specified store.',
  value: {
    companyAccount: 'YOUR_COMPANY_ACCOUNT',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    store: 'YOUR_STORE',
    terminals: ['P400Plus-275479597'],
  },
}
export const PostAssignTerminalsAssignTerminalStore200Example = {
  summary: "Example response for request 'assignTerminalStore'",
  value: { results: { 'P400Plus-275479597': 'RemoveConfigScheduled' } },
}
export const PostFindTerminalFindTerminalExample = {
  summary: 'Find where a terminal is assigned to',
  description:
    'Returns the company account, merchant account, or store that the payment terminal is assigned to.',
  value: { terminal: 'M400-401972715' },
}
export const PostFindTerminalFindTerminal200Example = {
  summary: "Example response for request 'findTerminal'",
  value: {
    companyAccount: 'YOUR_COMPANY_ACCOUNT',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    merchantInventory: false,
    store: 'YOUR_STORE',
    terminal: 'M400-401972715',
  },
}
export const PostGetStoresUnderAccountGetStoresCompanyExample = {
  summary: 'Get all the stores under a company',
  description: 'Returns a list of all stores associated with the specified company account.',
  value: { companyAccount: 'YOUR_COMPANY_ACCOUNT' },
}
export const PostGetStoresUnderAccountGetStoresCompany200Example = {
  summary: "Example response for request 'getStoresCompany'",
  value: {
    stores: [
      {
        store: 'YOUR_STORE',
        description: 'YOUR_STORE',
        address: {
          city: 'The City',
          countryCode: 'NL',
          postalCode: '1234',
          streetAddress: 'The Street',
        },
        status: 'Active',
        merchantAccountCode: 'YOUR_MERCHANT_ACCOUNT',
      },
    ],
  },
}
export const PostGetStoresUnderAccountGetStoresMerchantExample = {
  summary: 'Get all the stores under a merchant account',
  description: 'Returns a list of all stores associated with the specified merchant account.',
  value: { companyAccount: 'YOUR_COMPANY_ACCOUNT', merchantAccount: 'YOUR_MERCHANT_ACCOUNT' },
}
export const PostGetStoresUnderAccountGetStoresMerchant200Example = {
  summary: "Example response for request 'getStoresMerchant'",
  value: {
    stores: [
      {
        store: 'YOUR_STORE',
        description: 'YOUR_STORE',
        address: {
          city: 'The City',
          countryCode: 'NL',
          postalCode: '1234',
          streetAddress: 'The Street',
        },
        status: 'Active',
        merchantAccountCode: 'YOUR_MERCHANT_ACCOUNT',
      },
    ],
  },
}
export const PostGetTerminalDetailsGetTerminalDetailsExample = {
  summary: 'Get information about a specific terminal',
  description:
    'Returns the details of a payment terminal, including where the terminal is assigned to.',
  value: { terminal: 'M400-401972715' },
}
export const PostGetTerminalDetailsGetTerminalDetails200Example = {
  summary: "Example response for request 'getTerminalDetails'",
  value: {
    companyAccount: 'YOUR_COMPANY_ACCOUNT',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    merchantInventory: false,
    store: 'YOUR_STORE',
    terminal: 'M400-401972715',
    deviceModel: 'M400',
    serialNumber: '401-972-715',
    permanentTerminalId: '88912016',
    terminalStatus: 'SwitchedOff',
    firmwareVersion: 'Verifone_VOS 1.57.6',
    country: 'NETHERLANDS',
    storeDetails: {
      store: 'YOUR_STORE',
      description: 'TestStore',
      address: {
        city: 'The City',
        countryCode: 'NL',
        postalCode: '1234',
        streetAddress: 'The Street',
      },
    },
    ethernetMac: '60:c7:98:5a:69:cd',
    ethernetIp: '192.168.2.11',
    wifiMac: 'c4:ac:59:47:f3:71',
    wifiIp: '192.168.2.12',
    dhcpEnabled: false,
  },
}
export const PostGetTerminalsUnderAccountGetTerminalsCompanyExample = {
  summary: 'Get all the terminals under a company account',
  description:
    'Returns a list of terminals associated with the company, indicating where each terminal is assigned to.',
  value: { companyAccount: 'YOUR_COMPANY_ACCOUNT' },
}
export const PostGetTerminalsUnderAccountGetTerminalsCompany200Example = {
  summary: "Example response for request 'getTerminalsCompany'",
  value: {
    companyAccount: 'YOUR_COMPANY_ACCOUNT',
    merchantAccounts: [
      {
        merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
        inStoreTerminals: ['P400Plus-275479597'],
        stores: [{ store: 'YOUR_STORE', inStoreTerminals: ['M400-401972715'] }],
      },
    ],
  },
}
export const PostGetTerminalsUnderAccountGetTerminalsMerchantExample = {
  summary: 'Get all the terminals under a merchant account',
  description:
    'Returns a list of terminals associated with the merchant account, indicating where each terminal is assigned to.',
  value: { companyAccount: 'YOUR_COMPANY_ACCOUNT', merchantAccount: 'YOUR_MERCHANT_ACCOUNT' },
}
export const PostGetTerminalsUnderAccountGetTerminalsMerchant200Example = {
  summary: "Example response for request 'getTerminalsMerchant'",
  value: {
    companyAccount: 'YOUR_COMPANY_ACCOUNT',
    merchantAccounts: [
      {
        merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
        inStoreTerminals: ['P400Plus-275479597'],
        stores: [{ store: 'YOUR_STORE', inStoreTerminals: ['M400-401972715'] }],
      },
    ],
  },
}
export const PostGetTerminalsUnderAccountGetTerminalsStoreExample = {
  summary: 'Get all the terminals assigned to a store',
  description: 'Returns a list of terminals assigned to the specified store.',
  value: {
    companyAccount: 'YOUR_COMPANY_ACCOUNT',
    merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
    store: 'YOUR_STORE',
  },
}
export const PostGetTerminalsUnderAccountGetTerminalsStore200Example = {
  summary: "Example response for request 'getTerminalsStore'",
  value: {
    companyAccount: 'YOUR_COMPANY_ACCOUNT',
    merchantAccounts: [
      {
        merchantAccount: 'YOUR_MERCHANT_ACCOUNT',
        stores: [{ store: 'YOUR_STORE', inStoreTerminals: ['M400-401972715'] }],
      },
    ],
  },
}
