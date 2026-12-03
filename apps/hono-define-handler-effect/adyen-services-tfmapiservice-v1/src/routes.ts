import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const AddressSchema = Schema.StructWithRest(
  Schema.Struct({
    city: Schema.optionalKey(Schema.String),
    countryCode: Schema.optionalKey(Schema.String),
    postalCode: Schema.optionalKey(Schema.String),
    stateOrProvince: Schema.optionalKey(Schema.String),
    streetAddress: Schema.optionalKey(Schema.String),
    streetAddress2: Schema.optionalKey(Schema.String),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'city',
        'countryCode',
        'postalCode',
        'stateOrProvince',
        'streetAddress',
        'streetAddress2',
      ].includes(key),
    ),
  ),
)

export type Address = Schema.Schema.Type<typeof AddressSchema>

export const AssignTerminalsRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    companyAccount: Schema.String.annotate({
      description:
        'Your company account. To return terminals to the company inventory, specify only this parameter and the `terminals`.',
    }),
    merchantAccount: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Name of the merchant account. Specify this parameter to assign terminals to this merchant account or to a store under this merchant account.',
      }),
    ),
    merchantInventory: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Boolean that indicates if you are assigning the terminals to the merchant inventory. Do not use when assigning terminals to a store. Required when assigning the terminal to a merchant account.\n\n- Set this to **true** to assign the terminals to the merchant inventory. This also means that the terminals cannot be boarded.\n\n- Set this to **false** to assign the terminals to the merchant account as in-store terminals. This makes the terminals ready to be boarded and to process payments through the specified merchant account.',
      }),
    ),
    store: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The store code of the store that you want to assign the terminals to.',
      }),
    ),
    terminals: Schema.Array(Schema.String).annotate({
      description:
        'Array containing a list of terminal IDs that you want to assign or reassign to the merchant account or store, or that you want to return to the company inventory.\n\nFor example, `["V400m-324689776","P400Plus-329127412"]`.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['companyAccount', 'merchantAccount', 'merchantInventory', 'store', 'terminals'].includes(
        key,
      ),
    ),
  ),
)

export type AssignTerminalsRequest = Schema.Schema.Type<typeof AssignTerminalsRequestSchema>

export const AssignTerminalsResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    results: Schema.Record(Schema.String, Schema.String).annotate({
      description:
        'Array that returns a list of the terminals, and for each terminal the result of assigning it to an account or store.\n\nThe results can be: \n\n - `Done`: The terminal has been assigned.\n\n - `AssignmentScheduled`: The terminal will be assigned asynschronously.\n\n - `RemoveConfigScheduled`: The terminal was previously assigned and boarded. Wait for the terminal to synchronize with the Adyen platform. For more information, refer to [Reassigning boarded terminals](https://docs.adyen.com/point-of-sale/managing-terminals/assign-terminals#reassign-boarded-terminals).\n\n - `Error`: There was an error when assigning the terminal. ',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['results'].includes(key))))

export type AssignTerminalsResponse = Schema.Schema.Type<typeof AssignTerminalsResponseSchema>

export const FindTerminalRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    terminal: Schema.String.annotate({
      description:
        'The unique terminal ID in the format `[Device model]-[Serial number]`. \n\nFor example, **V400m-324689776**.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['terminal'].includes(key))))

export type FindTerminalRequest = Schema.Schema.Type<typeof FindTerminalRequestSchema>

export const FindTerminalResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    companyAccount: Schema.String.annotate({
      description:
        'The company account that the terminal is associated with. If this is the only account level shown in the response, the terminal is assigned to the inventory of the company account.',
    }),
    merchantAccount: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The merchant account that the terminal is associated with. If the response doesn't contain a `store` the terminal is assigned to this merchant account.",
      }),
    ),
    merchantInventory: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Boolean that indicates if the terminal is assigned to the merchant inventory. This is returned when the terminal is assigned to a merchant account.\n\n- If **true**, this indicates that the terminal is in the merchant inventory. This also means that the terminal cannot be boarded.\n\n- If **false**, this indicates that the terminal is assigned to the merchant account as an in-store terminal. This means that the terminal is ready to be boarded, or is already boarded.',
      }),
    ),
    store: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The store code of the store that the terminal is assigned to.',
      }),
    ),
    terminal: Schema.String.annotate({ description: 'The unique terminal ID.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['companyAccount', 'merchantAccount', 'merchantInventory', 'store', 'terminal'].includes(key),
    ),
  ),
)

export type FindTerminalResponse = Schema.Schema.Type<typeof FindTerminalResponseSchema>

export const GetStoresUnderAccountRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    companyAccount: Schema.String.annotate({
      description:
        'The company account. If you only specify this parameter, the response includes the stores of all merchant accounts that are associated with the company account.',
    }),
    merchantAccount: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The merchant account. With this parameter, the response only includes the stores of the specified merchant account.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['companyAccount', 'merchantAccount'].includes(key)),
  ),
)

export type GetStoresUnderAccountRequest = Schema.Schema.Type<
  typeof GetStoresUnderAccountRequestSchema
>

export const StoreSchema = Schema.StructWithRest(
  Schema.Struct({
    address: Schema.optionalKey(
      AddressSchema.annotate({ description: 'The address of the store.' }),
    ),
    description: Schema.optionalKey(
      Schema.String.annotate({ description: 'The description of the store.' }),
    ),
    inStoreTerminals: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'The list of terminals assigned to the store.',
      }),
    ),
    merchantAccountCode: Schema.optionalKey(
      Schema.String.annotate({ description: 'The code of the merchant account.' }),
    ),
    status: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The status of the store:\n\n- `PreActive`: the store has been created, but not yet activated. \n\n- `Active`: the store has been activated. This means you can process payments for this store. \n\n- `Inactive`: the store is currently not active. \n\n- `InactiveWithModifications`: the store is currently not active, but payment modifications such as refunds are possible. \n\n- `Closed`: the store has been closed. ',
      }),
    ),
    store: Schema.String.annotate({ description: 'The code of the store.' }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'address',
        'description',
        'inStoreTerminals',
        'merchantAccountCode',
        'status',
        'store',
      ].includes(key),
    ),
  ),
)

export type Store = Schema.Schema.Type<typeof StoreSchema>

export const GetStoresUnderAccountResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    stores: Schema.optionalKey(
      Schema.Array(StoreSchema).annotate({
        description:
          'Array that returns a list of all stores for the specified merchant account, or for all merchant accounts under the company account.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['stores'].includes(key))))

export type GetStoresUnderAccountResponse = Schema.Schema.Type<
  typeof GetStoresUnderAccountResponseSchema
>

export const GetTerminalDetailsRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    terminal: Schema.String.annotate({
      description:
        'The unique terminal ID in the format `[Device model]-[Serial number]`. \n\nFor example, **V400m-324689776**.',
    }),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(Schema.makeFilter((input) => Object.keys(input).every((key) => ['terminal'].includes(key))))

export type GetTerminalDetailsRequest = Schema.Schema.Type<typeof GetTerminalDetailsRequestSchema>

export const GetTerminalDetailsResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    bluetoothIp: Schema.optionalKey(
      Schema.String.annotate({ description: 'The Bluetooth IP address of the terminal.' }),
    ),
    bluetoothMac: Schema.optionalKey(
      Schema.String.annotate({ description: 'The Bluetooth MAC address of the terminal.' }),
    ),
    companyAccount: Schema.String.annotate({
      description:
        'The company account that the terminal is associated with. If this is the only account level shown in the response, the terminal is assigned to the inventory of the company account.',
    }),
    country: Schema.optionalKey(
      Schema.String.annotate({ description: 'The country where the terminal is used.' }),
    ),
    deviceModel: Schema.optionalKey(
      Schema.String.annotate({ description: 'The model name of the terminal.' }),
    ),
    dhcpEnabled: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Indicates whether assigning IP addresses through a DHCP server is enabled on the terminal.',
      }),
    ),
    displayLabel: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The label shown on the status bar of the display. This label (if any) is specified in your Customer Area.',
      }),
    ),
    ethernetIp: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: "The terminal's IP address in your Ethernet network.",
      }),
    ),
    ethernetMac: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description: "The terminal's MAC address in your Ethernet network.",
      }),
    ),
    firmwareVersion: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The software release currently in use on the terminal.',
      }),
    ),
    iccid: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The integrated circuit card identifier (ICCID) of the SIM card in the terminal.',
      }),
    ),
    lastActivityDateTime: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          'Date and time of the last activity on the terminal. Not included when the last activity was more than 14 days ago.',
      }),
    ),
    lastTransactionDateTime: Schema.optionalKey(
      Schema.NullOr(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ).annotate({
        description:
          'Date and time of the last transaction on the terminal. Not included when the last transaction was more than 14 days ago.',
      }),
    ),
    linkNegotiation: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'The Ethernet link negotiation that the terminal uses: \n\n- `auto`: Auto-negotiation\n\n- `100full`: 100 Mbps full duplex',
      }),
    ),
    merchantAccount: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The merchant account that the terminal is associated with. If the response doesn't contain a `store` the terminal is assigned to this merchant account.",
      }),
    ),
    merchantInventory: Schema.optionalKey(
      Schema.Boolean.annotate({
        description:
          'Boolean that indicates if the terminal is assigned to the merchant inventory. This is returned when the terminal is assigned to a merchant account.\n\n- If **true**, this indicates that the terminal is in the merchant inventory. This also means that the terminal cannot be boarded.\n\n- If **false**, this indicates that the terminal is assigned to the merchant account as an in-store terminal. This means that the terminal is ready to be boarded, or is already boarded.',
      }),
    ),
    permanentTerminalId: Schema.optionalKey(
      Schema.String.annotate({ description: 'The permanent terminal ID.' }),
    ),
    serialNumber: Schema.optionalKey(
      Schema.String.annotate({ description: 'The serial number of the terminal.' }),
    ),
    simStatus: Schema.optionalKey(
      Schema.NullOr(Schema.String).annotate({
        description:
          'On a terminal that supports 3G or 4G connectivity, indicates the status of the SIM card in the terminal: ACTIVE or INVENTORY.',
      }),
    ),
    store: Schema.optionalKey(
      Schema.String.annotate({
        description: 'The store code of the store that the terminal is assigned to.',
      }),
    ),
    storeDetails: Schema.optionalKey(
      StoreSchema.annotate({ description: 'The store that the terminal is assigned to.' }),
    ),
    terminal: Schema.String.annotate({ description: 'The unique terminal ID.' }),
    terminalStatus: Schema.optionalKey(
      Schema.Literals([
        'OnlineLast1Day',
        'OnlineLast2Days',
        'OnlineLast3Days',
        'OnlineLast4Days',
        'OnlineLast5Days',
        'OnlineLast6Days',
        'OnlineLast7Days',
        'OnlineToday',
        'ReAssignToInventoryPending',
        'ReAssignToMerchantInventoryPending',
        'ReAssignToStorePending',
        'SwitchedOff',
      ]).annotate({
        description:
          'The status of the terminal: \n\n- `OnlineToday`, `OnlineLast1Day`, `OnlineLast2Days` etcetera to `OnlineLast7Days`: Indicates when in the past week the terminal was last online. \n\n- `SwitchedOff`: Indicates it was more than a week ago that the terminal was last online. \n\n- `ReAssignToInventoryPending`, `ReAssignToStorePending`, `ReAssignToMerchantInventoryPending`: Indicates the terminal is scheduled to be reassigned.',
      }),
    ),
    wifiIp: Schema.optionalKey(
      Schema.String.annotate({ description: "The terminal's IP address in your Wi-Fi network." }),
    ),
    wifiMac: Schema.optionalKey(
      Schema.String.annotate({ description: "The terminal's MAC address in your Wi-Fi network." }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      [
        'bluetoothIp',
        'bluetoothMac',
        'companyAccount',
        'country',
        'deviceModel',
        'dhcpEnabled',
        'displayLabel',
        'ethernetIp',
        'ethernetMac',
        'firmwareVersion',
        'iccid',
        'lastActivityDateTime',
        'lastTransactionDateTime',
        'linkNegotiation',
        'merchantAccount',
        'merchantInventory',
        'permanentTerminalId',
        'serialNumber',
        'simStatus',
        'store',
        'storeDetails',
        'terminal',
        'terminalStatus',
        'wifiIp',
        'wifiMac',
      ].includes(key),
    ),
  ),
)

export type GetTerminalDetailsResponse = Schema.Schema.Type<typeof GetTerminalDetailsResponseSchema>

export const GetTerminalsUnderAccountRequestSchema = Schema.StructWithRest(
  Schema.Struct({
    companyAccount: Schema.String.annotate({
      description:
        'Your company account. If you only specify this parameter, the response includes all terminals at all account levels.',
    }),
    merchantAccount: Schema.optionalKey(
      Schema.String.annotate({
        description:
          "The merchant account. This is required if you are retrieving the terminals assigned to a store.If you don't specify a `store` the response includes the terminals assigned to the specified merchant account and the terminals assigned to the stores under this merchant account.",
      }),
    ),
    store: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'The store code of the store. With this parameter, the response only includes the terminals assigned to the specified store.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) => ['companyAccount', 'merchantAccount', 'store'].includes(key)),
  ),
)

export type GetTerminalsUnderAccountRequest = Schema.Schema.Type<
  typeof GetTerminalsUnderAccountRequestSchema
>

export const MerchantAccountSchema = Schema.StructWithRest(
  Schema.Struct({
    inStoreTerminals: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'List of terminals assigned to this merchant account as in-store terminals. This means that the terminal is ready to be boarded, or is already boarded.',
      }),
    ),
    inventoryTerminals: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description: 'List of terminals assigned to the inventory of this merchant account.',
      }),
    ),
    merchantAccount: Schema.String.annotate({ description: 'The merchant account.' }),
    stores: Schema.optionalKey(
      Schema.Array(StoreSchema).annotate({
        description: 'Array of stores under this merchant account.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['inStoreTerminals', 'inventoryTerminals', 'merchantAccount', 'stores'].includes(key),
    ),
  ),
)

export type MerchantAccount = Schema.Schema.Type<typeof MerchantAccountSchema>

export const GetTerminalsUnderAccountResponseSchema = Schema.StructWithRest(
  Schema.Struct({
    companyAccount: Schema.String.annotate({ description: 'Your company account.' }),
    inventoryTerminals: Schema.optionalKey(
      Schema.Array(Schema.String).annotate({
        description:
          'Array that returns a list of all terminals that are in the inventory of the company account.',
      }),
    ),
    merchantAccounts: Schema.optionalKey(
      Schema.Array(MerchantAccountSchema).annotate({
        description:
          'Array that returns a list of all merchant accounts belonging to the company account.',
      }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['companyAccount', 'inventoryTerminals', 'merchantAccounts'].includes(key),
    ),
  ),
)

export type GetTerminalsUnderAccountResponse = Schema.Schema.Type<
  typeof GetTerminalsUnderAccountResponseSchema
>

export const ServiceErrorSchema = Schema.StructWithRest(
  Schema.Struct({
    errorCode: Schema.optionalKey(
      Schema.String.annotate({ description: 'The error code mapped to the error message.' }),
    ),
    errorType: Schema.optionalKey(
      Schema.String.annotate({ description: 'The category of the error.' }),
    ),
    message: Schema.optionalKey(
      Schema.String.annotate({ description: 'A short explanation of the issue.' }),
    ),
    pspReference: Schema.optionalKey(
      Schema.String.annotate({ description: 'The PSP reference of the payment.' }),
    ),
    status: Schema.optionalKey(
      Schema.Number.check(Schema.isInt32()).annotate({ description: 'The HTTP response status.' }),
    ),
  }),
  [Schema.Record(Schema.String, Schema.Unknown)],
).check(
  Schema.makeFilter((input) =>
    Object.keys(input).every((key) =>
      ['errorCode', 'errorType', 'message', 'pspReference', 'status'].includes(key),
    ),
  ),
)

export type ServiceError = Schema.Schema.Type<typeof ServiceErrorSchema>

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

export const postAssignTerminalsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(AssignTerminalsRequestSchema),
  response: Schema.toStandardSchemaV1(AssignTerminalsResponseSchema),
})

export const postFindTerminalHandler = defineHandler({
  json: Schema.toStandardSchemaV1(FindTerminalRequestSchema),
  response: Schema.toStandardSchemaV1(FindTerminalResponseSchema),
})

export const postGetStoresUnderAccountHandler = defineHandler({
  json: Schema.toStandardSchemaV1(GetStoresUnderAccountRequestSchema),
  response: Schema.toStandardSchemaV1(GetStoresUnderAccountResponseSchema),
})

export const postGetTerminalDetailsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(GetTerminalDetailsRequestSchema),
  response: Schema.toStandardSchemaV1(GetTerminalDetailsResponseSchema),
})

export const postGetTerminalsUnderAccountHandler = defineHandler({
  json: Schema.toStandardSchemaV1(GetTerminalsUnderAccountRequestSchema),
  response: Schema.toStandardSchemaV1(GetTerminalsUnderAccountResponseSchema),
})
