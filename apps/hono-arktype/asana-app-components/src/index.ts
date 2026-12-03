import { Hono } from 'hono'
import {
  actionMetadataUrlPathPlaceholderHandler,
  actionOnChangeCallbackPathPlaceholderHandler,
  actionOnSubmitCallbackPathPlaceholderHandler,
  formMetadataUrlPathPlaceholderHandler,
  modalFormTypeaheadUrlPathPlaceholderHandler,
  onChangeCallbackPathPlaceholderHandler,
  onSubmitCallbackPathPlaceholderHandler,
  resourceAttachUrlPathPlaceholderHandler,
  resourceTypeaheadUrlPathPlaceholderHandler,
  ruleActionTypeaheadUrlPathPlaceholderHandler,
  runActionUrlPathPlaceholderHandler,
  widgetMetadataUrlPathPlaceholderHandler,
} from './handlers'

const app = new Hono()

export const api = app
  .route('/', actionMetadataUrlPathPlaceholderHandler)
  .route('/', actionOnChangeCallbackPathPlaceholderHandler)
  .route('/', actionOnSubmitCallbackPathPlaceholderHandler)
  .route('/', formMetadataUrlPathPlaceholderHandler)
  .route('/', modalFormTypeaheadUrlPathPlaceholderHandler)
  .route('/', onChangeCallbackPathPlaceholderHandler)
  .route('/', onSubmitCallbackPathPlaceholderHandler)
  .route('/', resourceAttachUrlPathPlaceholderHandler)
  .route('/', resourceTypeaheadUrlPathPlaceholderHandler)
  .route('/', ruleActionTypeaheadUrlPathPlaceholderHandler)
  .route('/', runActionUrlPathPlaceholderHandler)
  .route('/', widgetMetadataUrlPathPlaceholderHandler)

export default app
