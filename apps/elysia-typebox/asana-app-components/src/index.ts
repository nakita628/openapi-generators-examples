import { Elysia } from 'elysia'
import { widgetMetadataUrlPathPlaceholder } from './modules/widgetMetadataUrlPathPlaceholder'
import { resourceAttachUrlPathPlaceholder } from './modules/resourceAttachUrlPathPlaceholder'
import { resourceTypeaheadUrlPathPlaceholder } from './modules/resourceTypeaheadUrlPathPlaceholder'
import { formMetadataUrlPathPlaceholder } from './modules/formMetadataUrlPathPlaceholder'
import { modalFormTypeaheadUrlPathPlaceholder } from './modules/modalFormTypeaheadUrlPathPlaceholder'
import { ruleActionTypeaheadUrlPathPlaceholder } from './modules/ruleActionTypeaheadUrlPathPlaceholder'
import { onChangeCallbackPathPlaceholder } from './modules/onChangeCallbackPathPlaceholder'
import { onSubmitCallbackPathPlaceholder } from './modules/onSubmitCallbackPathPlaceholder'
import { runActionUrlPathPlaceholder } from './modules/runActionUrlPathPlaceholder'
import { actionMetadataUrlPathPlaceholder } from './modules/actionMetadataUrlPathPlaceholder'
import { actionOnChangeCallbackPathPlaceholder } from './modules/actionOnChangeCallbackPathPlaceholder'
import { actionOnSubmitCallbackPathPlaceholder } from './modules/actionOnSubmitCallbackPathPlaceholder'

export const app = new Elysia()
  .use(widgetMetadataUrlPathPlaceholder)
  .use(resourceAttachUrlPathPlaceholder)
  .use(resourceTypeaheadUrlPathPlaceholder)
  .use(formMetadataUrlPathPlaceholder)
  .use(modalFormTypeaheadUrlPathPlaceholder)
  .use(ruleActionTypeaheadUrlPathPlaceholder)
  .use(onChangeCallbackPathPlaceholder)
  .use(onSubmitCallbackPathPlaceholder)
  .use(runActionUrlPathPlaceholder)
  .use(actionMetadataUrlPathPlaceholder)
  .use(actionOnChangeCallbackPathPlaceholder)
  .use(actionOnSubmitCallbackPathPlaceholder)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
