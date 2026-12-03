import { Elysia, t } from 'elysia'
import {
  BusinessMerchantCategorySchema,
  CardAccountsSchema,
  CardBusinessMerchantCategoriesSchema,
  CardCanBeUnlockedSchema,
  CardContactSchema,
  CardContactsSchema,
  CardCountriesSchema,
  CardCreatedAtSchema,
  CardCreatedResponseSchema,
  CardExpirySchema,
  CardHolderIdSchema,
  CardIdSchema,
  CardLabelSchema,
  CardLastDigitsSchema,
  CardMerchantControlsSchema,
  CardProductSchema,
  CardReferenceSchema,
  CardReferencesSchema,
  CardResponseSchema,
  CardResponseWithTerminatedSchema,
  CardSpendingPeriodSchema,
  CardStateSchema,
  CardStateWithTerminatedSchema,
  CardTerminatedAtSchema,
  CardUpdatedAtSchema,
  CardVirtualSchema,
  CardsResponseSchema,
  ErrorSchema,
  ErrorWithIdSchema,
  MccControlTypeSchema,
  MccControlsSchemaSchema,
  MccsSchema,
  MerchantControlsSchemaSchema,
  SpendProgramSchema,
  SpendingLimitPeriodicSchema,
  SpendingLimitPeriodicWithUsageSchema,
  SpendingLimitSingleTransactionSchema,
  SpendingLimitsSchemaSchema,
  SpendingLimitsWithUsageSchema,
  SpendingPeriodSchemaSchema,
  TransactionLimitCurrencySchema,
} from '../../components/schemas'
import { CardsModel } from './model'

export const cards = new Elysia()
  .model({
    BusinessMerchantCategory: BusinessMerchantCategorySchema,
    CardAccounts: CardAccountsSchema,
    CardBusinessMerchantCategories: CardBusinessMerchantCategoriesSchema,
    CardCanBeUnlocked: CardCanBeUnlockedSchema,
    CardContact: CardContactSchema,
    CardContacts: CardContactsSchema,
    CardCountries: CardCountriesSchema,
    CardCreatedAt: CardCreatedAtSchema,
    CardCreatedResponse: CardCreatedResponseSchema,
    CardExpiry: CardExpirySchema,
    CardHolderId: CardHolderIdSchema,
    CardId: CardIdSchema,
    CardLabel: CardLabelSchema,
    CardLastDigits: CardLastDigitsSchema,
    CardMerchantControls: CardMerchantControlsSchema,
    CardProduct: CardProductSchema,
    CardReference: CardReferenceSchema,
    CardReferences: CardReferencesSchema,
    CardResponse: CardResponseSchema,
    CardResponseWithTerminated: CardResponseWithTerminatedSchema,
    CardSpendingPeriod: CardSpendingPeriodSchema,
    CardState: CardStateSchema,
    CardStateWithTerminated: CardStateWithTerminatedSchema,
    CardTerminatedAt: CardTerminatedAtSchema,
    CardUpdatedAt: CardUpdatedAtSchema,
    CardVirtual: CardVirtualSchema,
    CardsResponse: CardsResponseSchema,
    Error: ErrorSchema,
    ErrorWithId: ErrorWithIdSchema,
    MccControlType: MccControlTypeSchema,
    MccControlsSchema: MccControlsSchemaSchema,
    Mccs: MccsSchema,
    MerchantControlsSchema: MerchantControlsSchemaSchema,
    SpendProgram: SpendProgramSchema,
    SpendingLimitPeriodic: SpendingLimitPeriodicSchema,
    SpendingLimitPeriodicWithUsage: SpendingLimitPeriodicWithUsageSchema,
    SpendingLimitSingleTransaction: SpendingLimitSingleTransactionSchema,
    SpendingLimitsSchema: SpendingLimitsSchemaSchema,
    SpendingLimitsWithUsage: SpendingLimitsWithUsageSchema,
    SpendingPeriodSchema: SpendingPeriodSchemaSchema,
    TransactionLimitCurrency: TransactionLimitCurrencySchema,
  })
  .get('/cards', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: CardsModel.getCardsQuery,
    headers: CardsModel.getCardsHeaders,
    response: { 200: 'CardsResponse', 400: 'ErrorWithId', default: 'Error' },
    detail: {
      tags: ['Cards'],
      summary: 'Retrieve a list of cards',
      description:
        "Get the list of all cards in your organisation.\n\nThe results are paginated and sorted by the `created_at` date in reverse chronological order.\nTerminated cards are not included in the list.\nTo check the status of a specific terminated card, [retrieve it by its ID](https://developer.revolut.com/docs/api/business#get-card).\n\n:::note\nTo increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::\n\nFor more information, see the guides: [Manage cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Cards** | Cards | Read | `cards:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      operationId: 'getCards',
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
    },
  })
  .post('/cards', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: CardsModel.createCardHeaders,
    body: CardsModel.createCardBody,
    response: {
      200: 'CardCreatedResponse',
      400: 'Error',
      404: 'Error',
      422: 'Error',
      429: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Cards'],
      summary: 'Create a card',
      description:
        "Create a new [team member card](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards), [company card](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards), or [auto-issued card](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards).\n\nWhen using the API, you can create only virtual cards.\nTo create a physical card, use the [Revolut Business app](https://business.revolut.com).\n\n:::note\nTo increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::\n\nFor more information, see the guides: [Manage cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Cards** | Cards | Write | `cards:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      operationId: 'createCard',
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
    },
  })
  .get('/cards/:card_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CardsModel.getCardParams,
    headers: CardsModel.getCardHeaders,
    response: { 200: 'CardResponseWithTerminated', 400: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Cards'],
      summary: 'Retrieve card details',
      description:
        "Get the details of a specific card, based on its ID.\n\n:::note\nTo increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::\n\nFor more information, see the guides: [Manage cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Cards** | Cards | Read | `cards:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      operationId: 'getCard',
      security: [{ ApiKey: [] }, { AccessToken: ['READ'] }],
    },
  })
  .delete('/cards/:card_id', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CardsModel.deleteCardParams,
    headers: CardsModel.deleteCardHeaders,
    response: { 204: t.Void(), 400: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Cards'],
      summary: 'Terminate a card',
      description:
        "Terminate a specific card, based on its ID.\n\nOnce the card is terminated, its state changes to `terminated`.\nTerminated cards are not returned when listing cards, but you can still retrieve a terminated card by its ID using the [`GET /cards/{card_id}` endpoint](https://developer.revolut.com/docs/api/business#get-card).\n\nA successful response does not get any content in return.\n\n:::note\nTo increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::\n\nFor more information, see the guides: [Manage cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Cards** | Cards | Write | `cards:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      operationId: 'deleteCard',
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
    },
  })
  .patch('/cards/:card_id', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: CardsModel.updateCardParams,
    headers: CardsModel.updateCardHeaders,
    body: CardsModel.updateCardBody,
    response: { 200: 'CardResponse', 400: 'Error', 404: 'Error', 422: 'Error', default: 'Error' },
    detail: {
      tags: ['Cards'],
      summary: 'Update card settings',
      description:
        "Update settings for a specific card, based on its ID.\n\n:::note\nTo increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::\n\nFor more information, see the guides: [Manage cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Cards** | Cards | Write | `cards:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      operationId: 'updateCard',
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
    },
  })
  .put('/cards/:card_id/contacts', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: CardsModel.updateCardContactsParams,
    headers: CardsModel.updateCardContactsHeaders,
    body: 'CardContacts',
    response: { 200: 'CardContacts', 400: 'Error', 404: 'Error', 422: 'Error', default: 'Error' },
    detail: {
      tags: ['Cards'],
      summary: 'Update card contacts',
      description:
        "Update the list of card contacts (`contact_ids`) for a [company card](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards).\n\n:::note\nTo increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::\n\nYou can only update cards with existing contacts.\nIf a card does not have any contacts assigned, this operation is not allowed.\n\nOn success, the updated list of contacts is returned.\n\n:::warning\nThis operation **overrides** the existing contacts.\nThis means that it removes the current list completely, and replaces it with the new one provided in this request.\n\nIf you want to add new contacts for the card instead of replacing the existing ones, make sure that you [fetch](https://developer.revolut.com/docs/api/business#get-card) the existing contacts first, and include them in your request.\n:::\n\nFor more information, see the guides: [Manage cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Cards** | Cards | Write | `cards:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      operationId: 'updateCardContacts',
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
    },
  })
  .put('/cards/:card_id/references', ({ params, headers, body }) => { throw new Error('Not implemented') }, {
    params: CardsModel.updateCardReferencesParams,
    headers: CardsModel.updateCardReferencesHeaders,
    body: 'CardReferences',
    response: { 200: 'CardReferences', 400: 'Error', 404: 'Error', 422: 'Error', default: 'Error' },
    detail: {
      tags: ['Cards'],
      summary: 'Update card references',
      description:
        "Update the list of [references (`references`)](https://developer.revolut.com/docs/api/business#get-card#response) for a [company](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) or [auto-issued card](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards).\n\n:::note\nTo increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::\n\nReferences can be amended up to 10 times.\nReference names must be unique.\n\nReferences are only supported for cards owned by the business (i.e. [company](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) or [auto-issued cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards)).\nThey can't be added to [team member cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards#different-types-of-cards) (i.e. with `holder_id` present). \n\nThe references recorded on a transaction are those assigned to the card at the time the transaction took place.\nIf the references are amended, they will only be applied to future transactions.\nExisting transaction are not affected.\n\nOn success, the updated list of references is returned.\n\n:::warning\nThis operation **overrides** the existing references.\nThis means that it removes the current list completely, and replaces it with the new one provided in this request.\n\nIf you want to add references to the card instead of replacing the existing ones, make sure that you [fetch](https://developer.revolut.com/docs/api/business#get-card) the existing references first, and include them in your request.\n\nTo delete existing references without adding new ones, simply provide an empty list.\n:::\n\nFor more information, see the guides: [Manage cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Cards** | Cards | Write | `cards:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      operationId: 'updateCardReferences',
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
    },
  })
  .post('/cards/:card_id/freeze', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CardsModel.freezeCardParams,
    headers: CardsModel.freezeCardHeaders,
    response: { 204: t.Void(), 400: 'Error', 403: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Cards'],
      summary: 'Freeze a card',
      description:
        "Freeze a card to make it temporarily unavailable for spending.\nYou can only freeze a card that is in the state `active`.\n\nA successful freeze changes the card's state to `frozen`, and no content is returned in the response.\n\n:::note\nTo increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::\n\nFor more information, see the guides: [Manage cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Cards** | Cards | Write | `cards:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      operationId: 'freezeCard',
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
    },
  })
  .post('/cards/:card_id/unfreeze', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CardsModel.unfreezeCardParams,
    headers: CardsModel.unfreezeCardHeaders,
    response: { 204: t.Void(), 400: 'Error', 403: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Cards'],
      summary: 'Unfreeze a card',
      description:
        "Unfreeze a card to re-enable spending for that card.\nYou can only unfreeze a card that is in the state `frozen`.\n\nA successful unfreeze changes the card's state back to `active`, and no content is returned in the response.\n\n:::note\nTo increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::\n\nFor more information, see the guides: [Manage cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Cards** | Cards | Write | `cards:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      operationId: 'unfreezeCard',
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
    },
  })
  .post('/cards/:card_id/lock', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CardsModel.lockCardParams,
    headers: CardsModel.lockCardHeaders,
    response: { 204: t.Void(), 400: 'Error', 403: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Cards'],
      summary: 'Lock a card',
      description:
        "Apply an admin lock to a card to make it temporarily unavailable for spending.\n\nA successful lock changes the card's state to `locked`, and no content is returned in the response.\n\n:::note\nTo increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::\n\nFor more information, see the guides: [Manage cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Cards** | Cards | Write | `cards:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      operationId: 'lockCard',
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
    },
  })
  .post('/cards/:card_id/unlock', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CardsModel.unlockCardParams,
    headers: CardsModel.unlockCardHeaders,
    response: { 204: t.Void(), 400: 'Error', 403: 'Error', 404: 'Error', default: 'Error' },
    detail: {
      tags: ['Cards'],
      summary: 'Unlock a card',
      description:
        "Unlock a card locked with an admin lock or spending period settings to make it available for spending again.\n\n:::note\nTo increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::\n\n:::warning\nIf a card has a `spending_period` set and is locked due to being outside of that period, unlocking the card removes this spending period completely, including the end date.\n\nIf you want to unlock such a card but keep its spending period end date:\n1. [Fetch](https://developer.revolut.com/docs/api/business#get-card) the card's details.\n2. Save the `spending_period.end_date` and `spending_period.end_date_action` settings.\n3. [Unlock](https://developer.revolut.com/docs/api/business#unlock-card) the card.\n4. [Update](https://developer.revolut.com/docs/api/business#update-card) the card's `spending_period` by re-adding the saved settings.\n\n:::tip\nIf both start and end dates for the spending period are provided, and the card is locked due to those dates, to unlock such a card, [update](https://developer.revolut.com/docs/api/business#update-card) its `spending_period` settings instead.\n:::\n\nA successful unlock changes the card's state to `active`, and no content is returned in the response.\n\nFor more information, see the guides: [Manage cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Cards** | Cards | Write | `cards:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      operationId: 'unlockCard',
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
    },
  })
  .get('/cards/:card_id/sensitive-details', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: CardsModel.getSensitiveCardDetailsParams,
    headers: CardsModel.getSensitiveCardDetailsHeaders,
    response: {
      200: CardsModel.getSensitiveCardDetailsResponse200,
      400: 'Error',
      403: 'Error',
      404: 'Error',
      default: 'Error',
    },
    detail: {
      tags: ['Cards'],
      summary: 'Retrieve sensitive card details',
      description:
        "Get sensitive details of a specific card, based on its ID.\n\nRequires the `READ_SENSITIVE_CARD_DATA` token scope. For more information, see the **Authorization** section.\n\n:::note\nTo increase your account's card limits, please contact [Revolut API Support](mailto:api-requests@revolut.com).\n:::\n\nFor more information, see the guides: [Manage cards](https://developer.revolut.com/docs/guides/manage-accounts/cards/manage-cards).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Cards** | Card sensitive details | Read | `card-sensitive-details:read` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).",
      operationId: 'getSensitiveCardDetails',
      security: [{ ApiKey: [] }, { AccessToken: ['READ_SENSITIVE_CARD_DATA'] }],
    },
  })
