import { initTRPC } from '@trpc/server'
import { accountRolesRouter } from './account-roles'
import { accountsRouter } from './accounts'
import { addonsRouter } from './addons'
import { authenticateRouter } from './authenticate'
import { billingRouter } from './billing'
import { clientRolesRouter } from './client-roles'
import { clientsRouter } from './clients'
import { configurationsRouter } from './configurations'
import { contactAddressExportsRouter } from './contact-address-exports'
import { contactAddressImportRouter } from './contact-address-import'
import { contactAddressesRouter } from './contact-addresses'
import { devicesRouter } from './devices'
import { docsRouter } from './docs'
import { documentsRouter } from './documents'
import { emailsRouter } from './emails'
import { exportsRouter } from './exports'
import { fileUploadsRouter } from './file-uploads'
import { formrulesRouter } from './formrules'
import { integrationsRouter } from './integrations'
import { metafieldsRouter } from './metafields'
import { notificationTemplatesRouter } from './notification-templates'
import { notificationsRouter } from './notifications'
import { ordersRouter } from './orders'
import { passwordChangeRouter } from './password-change'
import { passwordResetRouter } from './password-reset'
import { passwordResetConfirmRouter } from './password-reset-confirm'
import { pushNotificationsRouter } from './push-notifications'
import { recurrencesRouter } from './recurrences'
import { registerRouter } from './register'
import { reportsRouter } from './reports'
import { reviewsRouter } from './reviews'
import { routeOptimizationsRouter } from './route-optimizations'
import { routesRouter } from './routes'
import { scenesRouter } from './scenes'
import { signaturesRouter } from './signatures'
import { smsRouter } from './sms'
import { taskAddressFeaturesRouter } from './task-address-features'
import { taskCommandsRouter } from './task-commands'
import { taskEventTracksRouter } from './task-event-tracks'
import { taskEventsRouter } from './task-events'
import { taskExportsRouter } from './task-exports'
import { taskFormsRouter } from './task-forms'
import { taskImportRouter } from './task-import'
import { taskImportMappingRouter } from './task-import-mapping'
import { taskMetadatasRouter } from './task-metadatas'
import { tasksRouter } from './tasks'
import { timeLocationFeaturesRouter } from './time-location-features'
import { timeLocationsRouter } from './time-locations'
import { trackersRouter } from './trackers'
import { usersRouter } from './users'
import { usersOnDutyLogRouter } from './users-on-duty-log'
import { webhooksRouter } from './webhooks'
import { workerFeaturesRouter } from './worker-features'
import { workerTracksRouter } from './worker-tracks'
import { workingStateRouter } from './working-state'

const t = initTRPC.create()

export const appRouter = t.router({
  accountRoles: accountRolesRouter,
  accounts: accountsRouter,
  addons: addonsRouter,
  authenticate: authenticateRouter,
  billing: billingRouter,
  clientRoles: clientRolesRouter,
  clients: clientsRouter,
  configurations: configurationsRouter,
  contactAddressExports: contactAddressExportsRouter,
  contactAddressImport: contactAddressImportRouter,
  contactAddresses: contactAddressesRouter,
  devices: devicesRouter,
  docs: docsRouter,
  documents: documentsRouter,
  emails: emailsRouter,
  exports: exportsRouter,
  fileUploads: fileUploadsRouter,
  formrules: formrulesRouter,
  integrations: integrationsRouter,
  metafields: metafieldsRouter,
  notificationTemplates: notificationTemplatesRouter,
  notifications: notificationsRouter,
  orders: ordersRouter,
  passwordChange: passwordChangeRouter,
  passwordReset: passwordResetRouter,
  passwordResetConfirm: passwordResetConfirmRouter,
  pushNotifications: pushNotificationsRouter,
  recurrences: recurrencesRouter,
  register: registerRouter,
  reports: reportsRouter,
  reviews: reviewsRouter,
  routeOptimizations: routeOptimizationsRouter,
  routes: routesRouter,
  scenes: scenesRouter,
  signatures: signaturesRouter,
  sms: smsRouter,
  taskAddressFeatures: taskAddressFeaturesRouter,
  taskCommands: taskCommandsRouter,
  taskEventTracks: taskEventTracksRouter,
  taskEvents: taskEventsRouter,
  taskExports: taskExportsRouter,
  taskForms: taskFormsRouter,
  taskImport: taskImportRouter,
  taskImportMapping: taskImportMappingRouter,
  taskMetadatas: taskMetadatasRouter,
  tasks: tasksRouter,
  timeLocationFeatures: timeLocationFeaturesRouter,
  timeLocations: timeLocationsRouter,
  trackers: trackersRouter,
  users: usersRouter,
  usersOnDutyLog: usersOnDutyLogRouter,
  webhooks: webhooksRouter,
  workerFeatures: workerFeaturesRouter,
  workerTracks: workerTracksRouter,
  workingState: workingStateRouter,
})
