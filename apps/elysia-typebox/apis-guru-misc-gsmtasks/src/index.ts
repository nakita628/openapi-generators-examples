import { Elysia } from 'elysia'
import { accountRoles } from './modules/accountRoles'
import { accounts } from './modules/accounts'
import { addons } from './modules/addons'
import { authenticate } from './modules/authenticate'
import { billing } from './modules/billing'
import { clientRoles } from './modules/clientRoles'
import { clients } from './modules/clients'
import { configurations } from './modules/configurations'
import { contactAddressExports } from './modules/contactAddressExports'
import { contactAddressImport } from './modules/contactAddressImport'
import { contactAddresses } from './modules/contactAddresses'
import { devices } from './modules/devices'
import { docs } from './modules/docs'
import { documents } from './modules/documents'
import { emails } from './modules/emails'
import { exports } from './modules/exports'
import { fileUploads } from './modules/fileUploads'
import { formrules } from './modules/formrules'
import { integrations } from './modules/integrations'
import { metafields } from './modules/metafields'
import { notificationTemplates } from './modules/notificationTemplates'
import { notifications } from './modules/notifications'
import { orders } from './modules/orders'
import { passwordChange } from './modules/passwordChange'
import { passwordReset } from './modules/passwordReset'
import { passwordResetConfirm } from './modules/passwordResetConfirm'
import { pushNotifications } from './modules/pushNotifications'
import { recurrences } from './modules/recurrences'
import { register } from './modules/register'
import { reports } from './modules/reports'
import { reviews } from './modules/reviews'
import { routeOptimizations } from './modules/routeOptimizations'
import { routes } from './modules/routes'
import { scenes } from './modules/scenes'
import { signatures } from './modules/signatures'
import { sms } from './modules/sms'
import { taskAddressFeatures } from './modules/taskAddressFeatures'
import { taskCommands } from './modules/taskCommands'
import { taskEventTracks } from './modules/taskEventTracks'
import { taskEvents } from './modules/taskEvents'
import { taskExports } from './modules/taskExports'
import { taskForms } from './modules/taskForms'
import { taskImport } from './modules/taskImport'
import { taskImportMapping } from './modules/taskImportMapping'
import { taskMetadatas } from './modules/taskMetadatas'
import { tasks } from './modules/tasks'
import { timeLocationFeatures } from './modules/timeLocationFeatures'
import { timeLocations } from './modules/timeLocations'
import { trackers } from './modules/trackers'
import { users } from './modules/users'
import { usersOnDutyLog } from './modules/usersOnDutyLog'
import { webhooks } from './modules/webhooks'
import { workerFeatures } from './modules/workerFeatures'
import { workerTracks } from './modules/workerTracks'
import { workingState } from './modules/workingState'

export const app = new Elysia()
  .use(accountRoles)
  .use(accounts)
  .use(addons)
  .use(authenticate)
  .use(billing)
  .use(clientRoles)
  .use(clients)
  .use(configurations)
  .use(contactAddressExports)
  .use(contactAddressImport)
  .use(contactAddresses)
  .use(devices)
  .use(docs)
  .use(documents)
  .use(emails)
  .use(exports)
  .use(fileUploads)
  .use(formrules)
  .use(integrations)
  .use(metafields)
  .use(notificationTemplates)
  .use(notifications)
  .use(orders)
  .use(passwordChange)
  .use(passwordReset)
  .use(passwordResetConfirm)
  .use(pushNotifications)
  .use(recurrences)
  .use(register)
  .use(reports)
  .use(reviews)
  .use(routeOptimizations)
  .use(routes)
  .use(scenes)
  .use(signatures)
  .use(sms)
  .use(taskAddressFeatures)
  .use(taskCommands)
  .use(taskEventTracks)
  .use(taskEvents)
  .use(taskExports)
  .use(taskForms)
  .use(taskImport)
  .use(taskImportMapping)
  .use(taskMetadatas)
  .use(tasks)
  .use(timeLocationFeatures)
  .use(timeLocations)
  .use(trackers)
  .use(users)
  .use(usersOnDutyLog)
  .use(webhooks)
  .use(workerFeatures)
  .use(workerTracks)
  .use(workingState)

if (import.meta.main) {
  app.listen(3000)
  console.log(`🦊 Elysia is running at ${app.server?.hostname}:${app.server?.port}`)
}
