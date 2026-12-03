import { t } from 'elysia'

export const AddressSchema = t.Object(
  {
    city: t.Optional(t.String()),
    countryCode: t.Optional(t.String()),
    postalCode: t.Optional(t.String()),
    stateOrProvince: t.Optional(t.String()),
    streetAddress: t.Optional(t.String()),
    streetAddress2: t.Optional(t.String()),
  },
  { additionalProperties: false },
)

export const AssignTerminalsRequestSchema = t.Object(
  {
    companyAccount: t.String({
      description:
        'Your company account. To return terminals to the company inventory, specify only this parameter and the `terminals`.',
    }),
    merchantAccount: t.Optional(
      t.String({
        description:
          'Name of the merchant account. Specify this parameter to assign terminals to this merchant account or to a store under this merchant account.',
      }),
    ),
    merchantInventory: t.Optional(
      t.Boolean({
        description:
          'Boolean that indicates if you are assigning the terminals to the merchant inventory. Do not use when assigning terminals to a store. Required when assigning the terminal to a merchant account.\n\n- Set this to **true** to assign the terminals to the merchant inventory. This also means that the terminals cannot be boarded.\n\n- Set this to **false** to assign the terminals to the merchant account as in-store terminals. This makes the terminals ready to be boarded and to process payments through the specified merchant account.',
      }),
    ),
    store: t.Optional(
      t.String({
        description: 'The store code of the store that you want to assign the terminals to.',
      }),
    ),
    terminals: t.Array(t.String(), {
      description:
        'Array containing a list of terminal IDs that you want to assign or reassign to the merchant account or store, or that you want to return to the company inventory.\n\nFor example, `["V400m-324689776","P400Plus-329127412"]`.',
    }),
  },
  { additionalProperties: false },
)

export const AssignTerminalsResponseSchema = t.Object(
  {
    results: t.Record(t.String(), t.String(), {
      description:
        'Array that returns a list of the terminals, and for each terminal the result of assigning it to an account or store.\n\nThe results can be: \n\n - `Done`: The terminal has been assigned.\n\n - `AssignmentScheduled`: The terminal will be assigned asynschronously.\n\n - `RemoveConfigScheduled`: The terminal was previously assigned and boarded. Wait for the terminal to synchronize with the Adyen platform. For more information, refer to [Reassigning boarded terminals](https://docs.adyen.com/point-of-sale/managing-terminals/assign-terminals#reassign-boarded-terminals).\n\n - `Error`: There was an error when assigning the terminal. ',
    }),
  },
  { additionalProperties: false },
)

export const FindTerminalRequestSchema = t.Object(
  {
    terminal: t.String({
      description:
        'The unique terminal ID in the format `[Device model]-[Serial number]`. \n\nFor example, **V400m-324689776**.',
    }),
  },
  { additionalProperties: false },
)

export const FindTerminalResponseSchema = t.Object(
  {
    companyAccount: t.String({
      description:
        'The company account that the terminal is associated with. If this is the only account level shown in the response, the terminal is assigned to the inventory of the company account.',
    }),
    merchantAccount: t.Optional(
      t.String({
        description:
          "The merchant account that the terminal is associated with. If the response doesn't contain a `store` the terminal is assigned to this merchant account.",
      }),
    ),
    merchantInventory: t.Optional(
      t.Boolean({
        description:
          'Boolean that indicates if the terminal is assigned to the merchant inventory. This is returned when the terminal is assigned to a merchant account.\n\n- If **true**, this indicates that the terminal is in the merchant inventory. This also means that the terminal cannot be boarded.\n\n- If **false**, this indicates that the terminal is assigned to the merchant account as an in-store terminal. This means that the terminal is ready to be boarded, or is already boarded.',
      }),
    ),
    store: t.Optional(
      t.String({ description: 'The store code of the store that the terminal is assigned to.' }),
    ),
    terminal: t.String({ description: 'The unique terminal ID.' }),
  },
  { additionalProperties: false },
)

export const GetStoresUnderAccountRequestSchema = t.Object(
  {
    companyAccount: t.String({
      description:
        'The company account. If you only specify this parameter, the response includes the stores of all merchant accounts that are associated with the company account.',
    }),
    merchantAccount: t.Optional(
      t.String({
        description:
          'The merchant account. With this parameter, the response only includes the stores of the specified merchant account.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const StoreSchema = t.Object(
  {
    address: t.Optional(AddressSchema),
    description: t.Optional(t.String({ description: 'The description of the store.' })),
    inStoreTerminals: t.Optional(
      t.Array(t.String(), { description: 'The list of terminals assigned to the store.' }),
    ),
    merchantAccountCode: t.Optional(t.String({ description: 'The code of the merchant account.' })),
    status: t.Optional(
      t.String({
        description:
          'The status of the store:\n\n- `PreActive`: the store has been created, but not yet activated. \n\n- `Active`: the store has been activated. This means you can process payments for this store. \n\n- `Inactive`: the store is currently not active. \n\n- `InactiveWithModifications`: the store is currently not active, but payment modifications such as refunds are possible. \n\n- `Closed`: the store has been closed. ',
      }),
    ),
    store: t.String({ description: 'The code of the store.' }),
  },
  { additionalProperties: false },
)

export const GetStoresUnderAccountResponseSchema = t.Object(
  {
    stores: t.Optional(
      t.Array(StoreSchema, {
        description:
          'Array that returns a list of all stores for the specified merchant account, or for all merchant accounts under the company account.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const GetTerminalDetailsRequestSchema = t.Object(
  {
    terminal: t.String({
      description:
        'The unique terminal ID in the format `[Device model]-[Serial number]`. \n\nFor example, **V400m-324689776**.',
    }),
  },
  { additionalProperties: false },
)

export const GetTerminalDetailsResponseSchema = t.Object(
  {
    bluetoothIp: t.Optional(t.String({ description: 'The Bluetooth IP address of the terminal.' })),
    bluetoothMac: t.Optional(
      t.String({ description: 'The Bluetooth MAC address of the terminal.' }),
    ),
    companyAccount: t.String({
      description:
        'The company account that the terminal is associated with. If this is the only account level shown in the response, the terminal is assigned to the inventory of the company account.',
    }),
    country: t.Optional(t.String({ description: 'The country where the terminal is used.' })),
    deviceModel: t.Optional(t.String({ description: 'The model name of the terminal.' })),
    dhcpEnabled: t.Optional(
      t.Boolean({
        description:
          'Indicates whether assigning IP addresses through a DHCP server is enabled on the terminal.',
      }),
    ),
    displayLabel: t.Optional(
      t.Union([
        t.String({
          description:
            'The label shown on the status bar of the display. This label (if any) is specified in your Customer Area.',
        }),
        t.Null(),
      ]),
    ),
    ethernetIp: t.Optional(
      t.Union([
        t.String({ description: "The terminal's IP address in your Ethernet network." }),
        t.Null(),
      ]),
    ),
    ethernetMac: t.Optional(
      t.Union([
        t.String({ description: "The terminal's MAC address in your Ethernet network." }),
        t.Null(),
      ]),
    ),
    firmwareVersion: t.Optional(
      t.String({ description: 'The software release currently in use on the terminal.' }),
    ),
    iccid: t.Optional(
      t.Union([
        t.String({
          description:
            'The integrated circuit card identifier (ICCID) of the SIM card in the terminal.',
        }),
        t.Null(),
      ]),
    ),
    lastActivityDateTime: t.Optional(
      t.Union([
        t.Date({
          description:
            'Date and time of the last activity on the terminal. Not included when the last activity was more than 14 days ago.',
        }),
        t.Null(),
      ]),
    ),
    lastTransactionDateTime: t.Optional(
      t.Union([
        t.Date({
          description:
            'Date and time of the last transaction on the terminal. Not included when the last transaction was more than 14 days ago.',
        }),
        t.Null(),
      ]),
    ),
    linkNegotiation: t.Optional(
      t.Union([
        t.String({
          description:
            'The Ethernet link negotiation that the terminal uses: \n\n- `auto`: Auto-negotiation\n\n- `100full`: 100 Mbps full duplex',
        }),
        t.Null(),
      ]),
    ),
    merchantAccount: t.Optional(
      t.String({
        description:
          "The merchant account that the terminal is associated with. If the response doesn't contain a `store` the terminal is assigned to this merchant account.",
      }),
    ),
    merchantInventory: t.Optional(
      t.Boolean({
        description:
          'Boolean that indicates if the terminal is assigned to the merchant inventory. This is returned when the terminal is assigned to a merchant account.\n\n- If **true**, this indicates that the terminal is in the merchant inventory. This also means that the terminal cannot be boarded.\n\n- If **false**, this indicates that the terminal is assigned to the merchant account as an in-store terminal. This means that the terminal is ready to be boarded, or is already boarded.',
      }),
    ),
    permanentTerminalId: t.Optional(t.String({ description: 'The permanent terminal ID.' })),
    serialNumber: t.Optional(t.String({ description: 'The serial number of the terminal.' })),
    simStatus: t.Optional(
      t.Union([
        t.String({
          description:
            'On a terminal that supports 3G or 4G connectivity, indicates the status of the SIM card in the terminal: ACTIVE or INVENTORY.',
        }),
        t.Null(),
      ]),
    ),
    store: t.Optional(
      t.String({ description: 'The store code of the store that the terminal is assigned to.' }),
    ),
    storeDetails: t.Optional(StoreSchema),
    terminal: t.String({ description: 'The unique terminal ID.' }),
    terminalStatus: t.Optional(
      t.UnionEnum(
        [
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
        ],
        {
          description:
            'The status of the terminal: \n\n- `OnlineToday`, `OnlineLast1Day`, `OnlineLast2Days` etcetera to `OnlineLast7Days`: Indicates when in the past week the terminal was last online. \n\n- `SwitchedOff`: Indicates it was more than a week ago that the terminal was last online. \n\n- `ReAssignToInventoryPending`, `ReAssignToStorePending`, `ReAssignToMerchantInventoryPending`: Indicates the terminal is scheduled to be reassigned.',
          default: undefined,
        },
      ),
    ),
    wifiIp: t.Optional(
      t.String({ description: "The terminal's IP address in your Wi-Fi network." }),
    ),
    wifiMac: t.Optional(
      t.String({ description: "The terminal's MAC address in your Wi-Fi network." }),
    ),
  },
  { additionalProperties: false },
)

export const GetTerminalsUnderAccountRequestSchema = t.Object(
  {
    companyAccount: t.String({
      description:
        'Your company account. If you only specify this parameter, the response includes all terminals at all account levels.',
    }),
    merchantAccount: t.Optional(
      t.String({
        description:
          "The merchant account. This is required if you are retrieving the terminals assigned to a store.If you don't specify a `store` the response includes the terminals assigned to the specified merchant account and the terminals assigned to the stores under this merchant account.",
      }),
    ),
    store: t.Optional(
      t.String({
        description:
          'The store code of the store. With this parameter, the response only includes the terminals assigned to the specified store.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const MerchantAccountSchema = t.Object(
  {
    inStoreTerminals: t.Optional(
      t.Array(t.String(), {
        description:
          'List of terminals assigned to this merchant account as in-store terminals. This means that the terminal is ready to be boarded, or is already boarded.',
      }),
    ),
    inventoryTerminals: t.Optional(
      t.Array(t.String(), {
        description: 'List of terminals assigned to the inventory of this merchant account.',
      }),
    ),
    merchantAccount: t.String({ description: 'The merchant account.' }),
    stores: t.Optional(
      t.Array(StoreSchema, { description: 'Array of stores under this merchant account.' }),
    ),
  },
  { additionalProperties: false },
)

export const GetTerminalsUnderAccountResponseSchema = t.Object(
  {
    companyAccount: t.String({ description: 'Your company account.' }),
    inventoryTerminals: t.Optional(
      t.Array(t.String(), {
        description:
          'Array that returns a list of all terminals that are in the inventory of the company account.',
      }),
    ),
    merchantAccounts: t.Optional(
      t.Array(MerchantAccountSchema, {
        description:
          'Array that returns a list of all merchant accounts belonging to the company account.',
      }),
    ),
  },
  { additionalProperties: false },
)

export const ServiceErrorSchema = t.Object(
  {
    errorCode: t.Optional(t.String({ description: 'The error code mapped to the error message.' })),
    errorType: t.Optional(t.String({ description: 'The category of the error.' })),
    message: t.Optional(t.String({ description: 'A short explanation of the issue.' })),
    pspReference: t.Optional(t.String({ description: 'The PSP reference of the payment.' })),
    status: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        description: 'The HTTP response status.',
      }),
    ),
  },
  { additionalProperties: false },
)
