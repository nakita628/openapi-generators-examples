import { Hono } from 'hono'
import {
  getLinuxhostingsHandler,
  getLinuxhostingsDomainNameHandler,
  putLinuxhostingsDomainNameFtpConfigurationHandler,
  putLinuxhostingsDomainNamePhpsettingsApcuHandler,
  getLinuxhostingsDomainNamePhpsettingsAvailableversionsHandler,
  putLinuxhostingsDomainNamePhpsettingsMemorylimitHandler,
  putLinuxhostingsDomainNamePhpsettingsVersionHandler,
  getLinuxhostingsDomainNameScheduledtasksHandler,
  postLinuxhostingsDomainNameScheduledtasksHandler,
  getLinuxhostingsDomainNameScheduledtasksScheduledTaskIdHandler,
  putLinuxhostingsDomainNameScheduledtasksScheduledTaskIdHandler,
  deleteLinuxhostingsDomainNameScheduledtasksScheduledTaskIdHandler,
  putLinuxhostingsDomainNameSettingsGzipcompressionHandler,
  postLinuxhostingsDomainNameSitesSiteNameHostheadersHandler,
  putLinuxhostingsDomainNameSitesSiteNameHttp2ConfigurationHandler,
  putLinuxhostingsDomainNameSshConfigurationHandler,
  getLinuxhostingsDomainNameSshKeysHandler,
  postLinuxhostingsDomainNameSshKeysHandler,
  deleteLinuxhostingsDomainNameSshKeysFingerprintHandler,
  putLinuxhostingsDomainNameSslsettingsHostnameAutoredirectHandler,
  putLinuxhostingsDomainNameSslsettingsHostnameLetsencryptHandler,
  postLinuxhostingsDomainNameSubsitesHandler,
  deleteLinuxhostingsDomainNameSubsitesSiteNameHandler,
} from '../routes'

export const linuxhostingsHandler = new Hono()
  .get(
    '/linuxhostings',
    getLinuxhostingsHandler(async (c, { query }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/linuxhostings/:domainName',
    getLinuxhostingsDomainNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/linuxhostings/:domainName/ftp/configuration',
    putLinuxhostingsDomainNameFtpConfigurationHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/linuxhostings/:domainName/phpsettings/apcu',
    putLinuxhostingsDomainNamePhpsettingsApcuHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/linuxhostings/:domainName/phpsettings/availableversions',
    getLinuxhostingsDomainNamePhpsettingsAvailableversionsHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/linuxhostings/:domainName/phpsettings/memorylimit',
    putLinuxhostingsDomainNamePhpsettingsMemorylimitHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/linuxhostings/:domainName/phpsettings/version',
    putLinuxhostingsDomainNamePhpsettingsVersionHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/linuxhostings/:domainName/scheduledtasks',
    getLinuxhostingsDomainNameScheduledtasksHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/linuxhostings/:domainName/scheduledtasks',
    postLinuxhostingsDomainNameScheduledtasksHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/linuxhostings/:domainName/scheduledtasks/:scheduledTaskId',
    getLinuxhostingsDomainNameScheduledtasksScheduledTaskIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/linuxhostings/:domainName/scheduledtasks/:scheduledTaskId',
    putLinuxhostingsDomainNameScheduledtasksScheduledTaskIdHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .delete(
    '/linuxhostings/:domainName/scheduledtasks/:scheduledTaskId',
    deleteLinuxhostingsDomainNameScheduledtasksScheduledTaskIdHandler(
      async (c, { param, query }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/linuxhostings/:domainName/settings/gzipcompression',
    putLinuxhostingsDomainNameSettingsGzipcompressionHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/linuxhostings/:domainName/sites/:siteName/hostheaders',
    postLinuxhostingsDomainNameSitesSiteNameHostheadersHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/linuxhostings/:domainName/sites/:siteName/http2/configuration',
    putLinuxhostingsDomainNameSitesSiteNameHttp2ConfigurationHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/linuxhostings/:domainName/ssh/configuration',
    putLinuxhostingsDomainNameSshConfigurationHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .get(
    '/linuxhostings/:domainName/ssh/keys',
    getLinuxhostingsDomainNameSshKeysHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .post(
    '/linuxhostings/:domainName/ssh/keys',
    postLinuxhostingsDomainNameSshKeysHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/linuxhostings/:domainName/ssh/keys/:fingerprint',
    deleteLinuxhostingsDomainNameSshKeysFingerprintHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
  .put(
    '/linuxhostings/:domainName/sslsettings/:hostname/autoredirect',
    putLinuxhostingsDomainNameSslsettingsHostnameAutoredirectHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .put(
    '/linuxhostings/:domainName/sslsettings/:hostname/letsencrypt',
    putLinuxhostingsDomainNameSslsettingsHostnameLetsencryptHandler(
      async (c, { param, query, json }) => { throw new Error('Not implemented') },
    ),
  )
  .post(
    '/linuxhostings/:domainName/subsites',
    postLinuxhostingsDomainNameSubsitesHandler(async (c, { param, query, json }) => { throw new Error('Not implemented') }),
  )
  .delete(
    '/linuxhostings/:domainName/subsites/:siteName',
    deleteLinuxhostingsDomainNameSubsitesSiteNameHandler(async (c, { param, query }) => { throw new Error('Not implemented') }),
  )
