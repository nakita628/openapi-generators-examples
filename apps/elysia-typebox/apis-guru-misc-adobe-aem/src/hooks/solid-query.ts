import { createQuery, createMutation, queryOptions, mutationOptions } from '@tanstack/solid-query'
import type {
  UndefinedInitialDataOptions,
  CreateMutationOptions,
  QueryClient,
} from '@tanstack/solid-query'
import { client } from '../lib'

export function getCqactionsHtmlKey() {
  return ['.cqactions.html'] as const
}

export function getAppsKey() {
  return ['apps'] as const
}

export function getBinKey() {
  return ['bin'] as const
}

export function getCrxKey() {
  return ['crx'] as const
}

export function getEtcKey() {
  return ['etc'] as const
}

export function getLibsKey() {
  return ['libs'] as const
}

export function getSystemKey() {
  return ['system'] as const
}

export function getIntermediatePathKey() {
  return ['{intermediatePath}'] as const
}

export function getPathKey() {
  return ['{path}'] as const
}

export function getPostCqactionsHtmlMutationKey() {
  return ['.cqactions.html', '/.cqactions.html', 'POST'] as const
}

export function getPostCqactionsHtmlMutationOptions<
  TError = Exclude<Awaited<ReturnType<(typeof client)['.cqactions.html']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client)['.cqactions.html']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client)['.cqactions.html']['post']>[0]
      options: Parameters<(typeof client)['.cqactions.html']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCqactionsHtmlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client['.cqactions.html'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCqactionsHtml<
  TError = Exclude<Awaited<ReturnType<(typeof client)['.cqactions.html']['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client)['.cqactions.html']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client)['.cqactions.html']['post']>[0]
            options: Parameters<(typeof client)['.cqactions.html']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCqactionsHtmlMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAppsSystemConfigComAdobeGraniteAuthSamlSamlAuthenticationHandlerConfigMutationKey() {
  return [
    'apps',
    '/apps/system/config/com.adobe.granite.auth.saml.SamlAuthenticationHandler.config',
    'POST',
  ] as const
}

export function getPostAppsSystemConfigComAdobeGraniteAuthSamlSamlAuthenticationHandlerConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apps.system.config)['com.adobe.granite.auth.saml.SamlAuthenticationHandler.config']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apps.system.config)['com.adobe.granite.auth.saml.SamlAuthenticationHandler.config']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client.apps.system.config)['com.adobe.granite.auth.saml.SamlAuthenticationHandler.config']['post']
      >[0]
      options?: Parameters<
        (typeof client.apps.system.config)['com.adobe.granite.auth.saml.SamlAuthenticationHandler.config']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostAppsSystemConfigComAdobeGraniteAuthSamlSamlAuthenticationHandlerConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps.system.config[
        'com.adobe.granite.auth.saml.SamlAuthenticationHandler.config'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsSystemConfigComAdobeGraniteAuthSamlSamlAuthenticationHandlerConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apps.system.config)['com.adobe.granite.auth.saml.SamlAuthenticationHandler.config']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.apps.system.config)['com.adobe.granite.auth.saml.SamlAuthenticationHandler.config']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              (typeof client.apps.system.config)['com.adobe.granite.auth.saml.SamlAuthenticationHandler.config']['post']
            >[0]
            options?: Parameters<
              (typeof client.apps.system.config)['com.adobe.granite.auth.saml.SamlAuthenticationHandler.config']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostAppsSystemConfigComAdobeGraniteAuthSamlSamlAuthenticationHandlerConfigMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAppsSystemConfigComShinesolutionsAemPasswordresetActivatorMutationKey() {
  return [
    'apps',
    '/apps/system/config/com.shinesolutions.aem.passwordreset.Activator',
    'POST',
  ] as const
}

export function getPostAppsSystemConfigComShinesolutionsAemPasswordresetActivatorMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apps.system.config)['com.shinesolutions.aem.passwordreset.Activator']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apps.system.config)['com.shinesolutions.aem.passwordreset.Activator']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client.apps.system.config)['com.shinesolutions.aem.passwordreset.Activator']['post']
      >[0]
      options?: Parameters<
        (typeof client.apps.system.config)['com.shinesolutions.aem.passwordreset.Activator']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsSystemConfigComShinesolutionsAemPasswordresetActivatorMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps.system.config[
        'com.shinesolutions.aem.passwordreset.Activator'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsSystemConfigComShinesolutionsAemPasswordresetActivator<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apps.system.config)['com.shinesolutions.aem.passwordreset.Activator']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.apps.system.config)['com.shinesolutions.aem.passwordreset.Activator']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              (typeof client.apps.system.config)['com.shinesolutions.aem.passwordreset.Activator']['post']
            >[0]
            options?: Parameters<
              (typeof client.apps.system.config)['com.shinesolutions.aem.passwordreset.Activator']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostAppsSystemConfigComShinesolutionsAemPasswordresetActivatorMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAppsSystemConfigComShinesolutionsHealthcheckHcImplActiveBundleHealthCheckMutationKey() {
  return [
    'apps',
    '/apps/system/config/com.shinesolutions.healthcheck.hc.impl.ActiveBundleHealthCheck',
    'POST',
  ] as const
}

export function getPostAppsSystemConfigComShinesolutionsHealthcheckHcImplActiveBundleHealthCheckMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apps.system.config)['com.shinesolutions.healthcheck.hc.impl.ActiveBundleHealthCheck']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apps.system.config)['com.shinesolutions.healthcheck.hc.impl.ActiveBundleHealthCheck']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client.apps.system.config)['com.shinesolutions.healthcheck.hc.impl.ActiveBundleHealthCheck']['post']
      >[0]
      options?: Parameters<
        (typeof client.apps.system.config)['com.shinesolutions.healthcheck.hc.impl.ActiveBundleHealthCheck']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostAppsSystemConfigComShinesolutionsHealthcheckHcImplActiveBundleHealthCheckMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps.system.config[
        'com.shinesolutions.healthcheck.hc.impl.ActiveBundleHealthCheck'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsSystemConfigComShinesolutionsHealthcheckHcImplActiveBundleHealthCheck<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apps.system.config)['com.shinesolutions.healthcheck.hc.impl.ActiveBundleHealthCheck']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.apps.system.config)['com.shinesolutions.healthcheck.hc.impl.ActiveBundleHealthCheck']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              (typeof client.apps.system.config)['com.shinesolutions.healthcheck.hc.impl.ActiveBundleHealthCheck']['post']
            >[0]
            options?: Parameters<
              (typeof client.apps.system.config)['com.shinesolutions.healthcheck.hc.impl.ActiveBundleHealthCheck']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostAppsSystemConfigComShinesolutionsHealthcheckHcImplActiveBundleHealthCheckMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAppsSystemConfigOrgApacheFelixHttpMutationKey() {
  return ['apps', '/apps/system/config/org.apache.felix.http', 'POST'] as const
}

export function getPostAppsSystemConfigOrgApacheFelixHttpMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apps.system.config)['org.apache.felix.http']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.apps.system.config)['org.apache.felix.http']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.apps.system.config)['org.apache.felix.http']['post']>[0]
      options?: Parameters<(typeof client.apps.system.config)['org.apache.felix.http']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsSystemConfigOrgApacheFelixHttpMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps.system.config['org.apache.felix.http'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsSystemConfigOrgApacheFelixHttp<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apps.system.config)['org.apache.felix.http']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.apps.system.config)['org.apache.felix.http']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              (typeof client.apps.system.config)['org.apache.felix.http']['post']
            >[0]
            options?: Parameters<
              (typeof client.apps.system.config)['org.apache.felix.http']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsSystemConfigOrgApacheFelixHttpMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAppsSystemConfigOrgApacheHttpProxyconfiguratorConfigMutationKey() {
  return ['apps', '/apps/system/config/org.apache.http.proxyconfigurator.config', 'POST'] as const
}

export function getPostAppsSystemConfigOrgApacheHttpProxyconfiguratorConfigMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apps.system.config)['org.apache.http.proxyconfigurator.config']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apps.system.config)['org.apache.http.proxyconfigurator.config']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client.apps.system.config)['org.apache.http.proxyconfigurator.config']['post']
      >[0]
      options?: Parameters<
        (typeof client.apps.system.config)['org.apache.http.proxyconfigurator.config']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsSystemConfigOrgApacheHttpProxyconfiguratorConfigMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps.system.config[
        'org.apache.http.proxyconfigurator.config'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsSystemConfigOrgApacheHttpProxyconfiguratorConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apps.system.config)['org.apache.http.proxyconfigurator.config']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.apps.system.config)['org.apache.http.proxyconfigurator.config']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              (typeof client.apps.system.config)['org.apache.http.proxyconfigurator.config']['post']
            >[0]
            options?: Parameters<
              (typeof client.apps.system.config)['org.apache.http.proxyconfigurator.config']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostAppsSystemConfigOrgApacheHttpProxyconfiguratorConfigMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAppsSystemConfigOrgApacheSlingJcrDavexImplServletsSlingDavExServletMutationKey() {
  return [
    'apps',
    '/apps/system/config/org.apache.sling.jcr.davex.impl.servlets.SlingDavExServlet',
    'POST',
  ] as const
}

export function getPostAppsSystemConfigOrgApacheSlingJcrDavexImplServletsSlingDavExServletMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apps.system.config)['org.apache.sling.jcr.davex.impl.servlets.SlingDavExServlet']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apps.system.config)['org.apache.sling.jcr.davex.impl.servlets.SlingDavExServlet']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client.apps.system.config)['org.apache.sling.jcr.davex.impl.servlets.SlingDavExServlet']['post']
      >[0]
      options?: Parameters<
        (typeof client.apps.system.config)['org.apache.sling.jcr.davex.impl.servlets.SlingDavExServlet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostAppsSystemConfigOrgApacheSlingJcrDavexImplServletsSlingDavExServletMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps.system.config[
        'org.apache.sling.jcr.davex.impl.servlets.SlingDavExServlet'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsSystemConfigOrgApacheSlingJcrDavexImplServletsSlingDavExServlet<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apps.system.config)['org.apache.sling.jcr.davex.impl.servlets.SlingDavExServlet']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.apps.system.config)['org.apache.sling.jcr.davex.impl.servlets.SlingDavExServlet']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              (typeof client.apps.system.config)['org.apache.sling.jcr.davex.impl.servlets.SlingDavExServlet']['post']
            >[0]
            options?: Parameters<
              (typeof client.apps.system.config)['org.apache.sling.jcr.davex.impl.servlets.SlingDavExServlet']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostAppsSystemConfigOrgApacheSlingJcrDavexImplServletsSlingDavExServletMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAppsSystemConfigOrgApacheSlingSecurityImplReferrerFilterMutationKey() {
  return [
    'apps',
    '/apps/system/config/org.apache.sling.security.impl.ReferrerFilter',
    'POST',
  ] as const
}

export function getPostAppsSystemConfigOrgApacheSlingSecurityImplReferrerFilterMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apps.system.config)['org.apache.sling.security.impl.ReferrerFilter']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apps.system.config)['org.apache.sling.security.impl.ReferrerFilter']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client.apps.system.config)['org.apache.sling.security.impl.ReferrerFilter']['post']
      >[0]
      options?: Parameters<
        (typeof client.apps.system.config)['org.apache.sling.security.impl.ReferrerFilter']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsSystemConfigOrgApacheSlingSecurityImplReferrerFilterMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps.system.config[
        'org.apache.sling.security.impl.ReferrerFilter'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsSystemConfigOrgApacheSlingSecurityImplReferrerFilter<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apps.system.config)['org.apache.sling.security.impl.ReferrerFilter']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.apps.system.config)['org.apache.sling.security.impl.ReferrerFilter']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              (typeof client.apps.system.config)['org.apache.sling.security.impl.ReferrerFilter']['post']
            >[0]
            options?: Parameters<
              (typeof client.apps.system.config)['org.apache.sling.security.impl.ReferrerFilter']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostAppsSystemConfigOrgApacheSlingSecurityImplReferrerFilterMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAppsSystemConfigOrgApacheSlingServletsGetDefaultGetServletMutationKey() {
  return [
    'apps',
    '/apps/system/config/org.apache.sling.servlets.get.DefaultGetServlet',
    'POST',
  ] as const
}

export function getPostAppsSystemConfigOrgApacheSlingServletsGetDefaultGetServletMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apps.system.config)['org.apache.sling.servlets.get.DefaultGetServlet']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apps.system.config)['org.apache.sling.servlets.get.DefaultGetServlet']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client.apps.system.config)['org.apache.sling.servlets.get.DefaultGetServlet']['post']
      >[0]
      options?: Parameters<
        (typeof client.apps.system.config)['org.apache.sling.servlets.get.DefaultGetServlet']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsSystemConfigOrgApacheSlingServletsGetDefaultGetServletMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps.system.config[
        'org.apache.sling.servlets.get.DefaultGetServlet'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsSystemConfigOrgApacheSlingServletsGetDefaultGetServlet<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apps.system.config)['org.apache.sling.servlets.get.DefaultGetServlet']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.apps.system.config)['org.apache.sling.servlets.get.DefaultGetServlet']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              (typeof client.apps.system.config)['org.apache.sling.servlets.get.DefaultGetServlet']['post']
            >[0]
            options?: Parameters<
              (typeof client.apps.system.config)['org.apache.sling.servlets.get.DefaultGetServlet']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostAppsSystemConfigOrgApacheSlingServletsGetDefaultGetServletMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostAppsSystemConfigConfigNodeNameMutationKey() {
  return ['apps', '/apps/system/config/{configNodeName}', 'POST'] as const
}

export function getPostAppsSystemConfigConfigNodeNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps.system.config>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.apps.system.config>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.apps.system.config>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.apps.system.config>['post']>[0]
      options?: Parameters<ReturnType<typeof client.apps.system.config>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostAppsSystemConfigConfigNodeNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.apps.system.config(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostAppsSystemConfigConfigNodeName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps.system.config>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.apps.system.config>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.apps.system.config>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.apps.system.config>['post']>[0]
            options?: Parameters<ReturnType<typeof client.apps.system.config>['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostAppsSystemConfigConfigNodeNameMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getBinQuerybuilderJsonQueryKey(
  options: Parameters<(typeof client.bin)['querybuilder.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bin', '/bin/querybuilder.json', keyArgs] as const
}

export function getBinQuerybuilderJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.bin)['querybuilder.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.bin)['querybuilder.json']['get']>>['error'],
    null
  >,
>(options: Parameters<(typeof client.bin)['querybuilder.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.bin)['querybuilder.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getBinQuerybuilderJsonQueryKey>
  >({
    queryKey: getBinQuerybuilderJsonQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.bin['querybuilder.json'].get({
        ...options,
        fetch: { ...options.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createBinQuerybuilderJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.bin)['querybuilder.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.bin)['querybuilder.json']['get']>>['error'],
    null
  >,
>(
  options: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.bin)['querybuilder.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getBinQuerybuilderJsonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options: Parameters<(typeof client.bin)['querybuilder.json']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options()
    return { ...getBinQuerybuilderJsonQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostBinQuerybuilderJsonMutationKey() {
  return ['bin', '/bin/querybuilder.json', 'POST'] as const
}

export function getPostBinQuerybuilderJsonMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.bin)['querybuilder.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.bin)['querybuilder.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.bin)['querybuilder.json']['post']>[0]
      options: Parameters<(typeof client.bin)['querybuilder.json']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostBinQuerybuilderJsonMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.bin['querybuilder.json'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostBinQuerybuilderJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.bin)['querybuilder.json']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.bin)['querybuilder.json']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client.bin)['querybuilder.json']['post']>[0]
            options: Parameters<(typeof client.bin)['querybuilder.json']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostBinQuerybuilderJsonMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCrxExplorerUiSetpasswordJspMutationKey() {
  return ['crx', '/crx/explorer/ui/setpassword.jsp', 'POST'] as const
}

export function getPostCrxExplorerUiSetpasswordJspMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crx.explorer.ui)['setpassword.jsp']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.crx.explorer.ui)['setpassword.jsp']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.crx.explorer.ui)['setpassword.jsp']['post']>[0]
      options: Parameters<(typeof client.crx.explorer.ui)['setpassword.jsp']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrxExplorerUiSetpasswordJspMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crx.explorer.ui['setpassword.jsp'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCrxExplorerUiSetpasswordJsp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crx.explorer.ui)['setpassword.jsp']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.crx.explorer.ui)['setpassword.jsp']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client.crx.explorer.ui)['setpassword.jsp']['post']>[0]
            options: Parameters<(typeof client.crx.explorer.ui)['setpassword.jsp']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCrxExplorerUiSetpasswordJspMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCrxPackmgrInstallstatusJspQueryKey() {
  return ['crx', '/crx/packmgr/installstatus.jsp'] as const
}

export function getCrxPackmgrInstallstatusJspQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.crx.packmgr)['installstatus.jsp']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crx.packmgr)['installstatus.jsp']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.crx.packmgr)['installstatus.jsp']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.crx.packmgr)['installstatus.jsp']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrxPackmgrInstallstatusJspQueryKey>
  >({
    queryKey: getCrxPackmgrInstallstatusJspQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crx.packmgr['installstatus.jsp'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCrxPackmgrInstallstatusJsp<
  TData = Extract<
    Awaited<ReturnType<(typeof client.crx.packmgr)['installstatus.jsp']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crx.packmgr)['installstatus.jsp']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.crx.packmgr)['installstatus.jsp']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCrxPackmgrInstallstatusJspQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.crx.packmgr)['installstatus.jsp']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCrxPackmgrInstallstatusJspQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostCrxPackmgrServiceJspMutationKey() {
  return ['crx', '/crx/packmgr/service.jsp', 'POST'] as const
}

export function getPostCrxPackmgrServiceJspMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crx.packmgr)['service.jsp']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.crx.packmgr)['service.jsp']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.crx.packmgr)['service.jsp']['post']>[0]
      options: Parameters<(typeof client.crx.packmgr)['service.jsp']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrxPackmgrServiceJspMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crx.packmgr['service.jsp'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCrxPackmgrServiceJsp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crx.packmgr)['service.jsp']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.crx.packmgr)['service.jsp']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client.crx.packmgr)['service.jsp']['post']>[0]
            options: Parameters<(typeof client.crx.packmgr)['service.jsp']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCrxPackmgrServiceJspMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostCrxPackmgrServiceJsonPathMutationKey() {
  return ['crx', '/crx/packmgr/service/.json/{path}', 'POST'] as const
}

export function getPostCrxPackmgrServiceJsonPathMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.crx.packmgr.service)['.json']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<(typeof client.crx.packmgr.service)['.json']>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<(typeof client.crx.packmgr.service)['.json']>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<(typeof client.crx.packmgr.service)['.json']>['post']>[0]
      options: Parameters<ReturnType<(typeof client.crx.packmgr.service)['.json']>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrxPackmgrServiceJsonPathMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crx.packmgr.service['.json'](params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCrxPackmgrServiceJsonPath<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.crx.packmgr.service)['.json']>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<(typeof client.crx.packmgr.service)['.json']>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<(typeof client.crx.packmgr.service)['.json']>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<(typeof client.crx.packmgr.service)['.json']>['post']>[0]
            options: Parameters<ReturnType<(typeof client.crx.packmgr.service)['.json']>['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCrxPackmgrServiceJsonPathMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCrxPackmgrServiceScriptHtmlQueryKey() {
  return ['crx', '/crx/packmgr/service/script.html'] as const
}

export function getCrxPackmgrServiceScriptHtmlQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.crx.packmgr.service)['script.html']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crx.packmgr.service)['script.html']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.crx.packmgr.service)['script.html']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.crx.packmgr.service)['script.html']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrxPackmgrServiceScriptHtmlQueryKey>
  >({
    queryKey: getCrxPackmgrServiceScriptHtmlQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crx.packmgr.service['script.html'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCrxPackmgrServiceScriptHtml<
  TData = Extract<
    Awaited<ReturnType<(typeof client.crx.packmgr.service)['script.html']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crx.packmgr.service)['script.html']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.crx.packmgr.service)['script.html']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCrxPackmgrServiceScriptHtmlQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.crx.packmgr.service)['script.html']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getCrxPackmgrServiceScriptHtmlQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostCrxPackmgrUpdateJspMutationKey() {
  return ['crx', '/crx/packmgr/update.jsp', 'POST'] as const
}

export function getPostCrxPackmgrUpdateJspMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crx.packmgr)['update.jsp']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.crx.packmgr)['update.jsp']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.crx.packmgr)['update.jsp']['post']>[0]
      options: Parameters<(typeof client.crx.packmgr)['update.jsp']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostCrxPackmgrUpdateJspMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.crx.packmgr['update.jsp'].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostCrxPackmgrUpdateJsp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crx.packmgr)['update.jsp']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.crx.packmgr)['update.jsp']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client.crx.packmgr)['update.jsp']['post']>[0]
            options: Parameters<(typeof client.crx.packmgr)['update.jsp']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostCrxPackmgrUpdateJspMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getCrxServerCrxDefaultJcrRoot1JsonQueryKey() {
  return ['crx', '/crx/server/crx.default/jcr:root/.1.json'] as const
}

export function getCrxServerCrxDefaultJcrRoot1JsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.crx.server)['crx.default']['jcr:root']['.1.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crx.server)['crx.default']['jcr:root']['.1.json']['get']>
    >['error'],
    null
  >,
>(
  options?: Parameters<(typeof client.crx.server)['crx.default']['jcr:root']['.1.json']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.crx.server)['crx.default']['jcr:root']['.1.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getCrxServerCrxDefaultJcrRoot1JsonQueryKey>
  >({
    queryKey: getCrxServerCrxDefaultJcrRoot1JsonQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.crx.server['crx.default']['jcr:root']['.1.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createCrxServerCrxDefaultJcrRoot1Json<
  TData = Extract<
    Awaited<ReturnType<(typeof client.crx.server)['crx.default']['jcr:root']['.1.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crx.server)['crx.default']['jcr:root']['.1.json']['get']>
    >['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.crx.server)['crx.default']['jcr:root']['.1.json']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getCrxServerCrxDefaultJcrRoot1JsonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.crx.server)['crx.default']['jcr:root']['.1.json']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getCrxServerCrxDefaultJcrRoot1JsonQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostEtcTruststoreMutationKey() {
  return ['etc', '/etc/truststore', 'POST'] as const
}

export function getPostEtcTruststoreMutationOptions<
  TError = Exclude<Awaited<ReturnType<typeof client.etc.truststore.post>>['error'], null>,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<Awaited<ReturnType<typeof client.etc.truststore.post>>, { error: null }>['data'],
    TError,
    {
      body: Parameters<typeof client.etc.truststore.post>[0]
      options?: Parameters<typeof client.etc.truststore.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostEtcTruststoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.etc.truststore.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostEtcTruststore<
  TError = Exclude<Awaited<ReturnType<typeof client.etc.truststore.post>>['error'], null>,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<typeof client.etc.truststore.post>>, { error: null }>['data'],
          TError,
          {
            body: Parameters<typeof client.etc.truststore.post>[0]
            options?: Parameters<typeof client.etc.truststore.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostEtcTruststoreMutationOptions<TError, TOnMutateResult>()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getEtcTruststoreTruststoreP12QueryKey() {
  return ['etc', '/etc/truststore/truststore.p12'] as const
}

export function getEtcTruststoreTruststoreP12QueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.etc.truststore)['truststore.p12']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.etc.truststore)['truststore.p12']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.etc.truststore)['truststore.p12']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.etc.truststore)['truststore.p12']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getEtcTruststoreTruststoreP12QueryKey>
  >({
    queryKey: getEtcTruststoreTruststoreP12QueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.etc.truststore['truststore.p12'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createEtcTruststoreTruststoreP12<
  TData = Extract<
    Awaited<ReturnType<(typeof client.etc.truststore)['truststore.p12']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.etc.truststore)['truststore.p12']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.etc.truststore)['truststore.p12']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getEtcTruststoreTruststoreP12QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.etc.truststore)['truststore.p12']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getEtcTruststoreTruststoreP12QueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getLibsGraniteCoreContentLoginHtmlQueryKey() {
  return ['libs', '/libs/granite/core/content/login.html'] as const
}

export function getLibsGraniteCoreContentLoginHtmlQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.libs.granite.core.content)['login.html']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.libs.granite.core.content)['login.html']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.libs.granite.core.content)['login.html']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.libs.granite.core.content)['login.html']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLibsGraniteCoreContentLoginHtmlQueryKey>
  >({
    queryKey: getLibsGraniteCoreContentLoginHtmlQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.libs.granite.core.content['login.html'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLibsGraniteCoreContentLoginHtml<
  TData = Extract<
    Awaited<ReturnType<(typeof client.libs.granite.core.content)['login.html']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.libs.granite.core.content)['login.html']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.libs.granite.core.content)['login.html']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLibsGraniteCoreContentLoginHtmlQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.libs.granite.core.content)['login.html']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLibsGraniteCoreContentLoginHtmlQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostLibsGraniteSecurityPostAuthorizablesMutationKey() {
  return ['libs', '/libs/granite/security/post/authorizables', 'POST'] as const
}

export function getPostLibsGraniteSecurityPostAuthorizablesMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.libs.granite.security.post.authorizables.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.libs.granite.security.post.authorizables.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<typeof client.libs.granite.security.post.authorizables.post>[0]
      options: Parameters<typeof client.libs.granite.security.post.authorizables.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLibsGraniteSecurityPostAuthorizablesMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.libs.granite.security.post.authorizables.post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostLibsGraniteSecurityPostAuthorizables<
  TError = Exclude<
    Awaited<ReturnType<typeof client.libs.granite.security.post.authorizables.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.libs.granite.security.post.authorizables.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<typeof client.libs.granite.security.post.authorizables.post>[0]
            options: Parameters<typeof client.libs.granite.security.post.authorizables.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostLibsGraniteSecurityPostAuthorizablesMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostLibsGraniteSecurityPostSslSetupHtmlMutationKey() {
  return ['libs', '/libs/granite/security/post/sslSetup.html', 'POST'] as const
}

export function getPostLibsGraniteSecurityPostSslSetupHtmlMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.libs.granite.security.post)['sslSetup.html']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.libs.granite.security.post)['sslSetup.html']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<(typeof client.libs.granite.security.post)['sslSetup.html']['post']>[0]
      options: Parameters<(typeof client.libs.granite.security.post)['sslSetup.html']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLibsGraniteSecurityPostSslSetupHtmlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.libs.granite.security.post['sslSetup.html'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostLibsGraniteSecurityPostSslSetupHtml<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.libs.granite.security.post)['sslSetup.html']['post']>
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<(typeof client.libs.granite.security.post)['sslSetup.html']['post']>
            >,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<(typeof client.libs.granite.security.post)['sslSetup.html']['post']>[0]
            options: Parameters<
              (typeof client.libs.granite.security.post)['sslSetup.html']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostLibsGraniteSecurityPostSslSetupHtmlMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostLibsGraniteSecurityPostTruststoreMutationKey() {
  return ['libs', '/libs/granite/security/post/truststore', 'POST'] as const
}

export function getPostLibsGraniteSecurityPostTruststoreMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<typeof client.libs.granite.security.post.truststore.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<typeof client.libs.granite.security.post.truststore.post>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<typeof client.libs.granite.security.post.truststore.post>[0]
      options?: Parameters<typeof client.libs.granite.security.post.truststore.post>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLibsGraniteSecurityPostTruststoreMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.libs.granite.security.post.truststore.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostLibsGraniteSecurityPostTruststore<
  TError = Exclude<
    Awaited<ReturnType<typeof client.libs.granite.security.post.truststore.post>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<typeof client.libs.granite.security.post.truststore.post>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<typeof client.libs.granite.security.post.truststore.post>[0]
            options?: Parameters<typeof client.libs.granite.security.post.truststore.post>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostLibsGraniteSecurityPostTruststoreMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getLibsGraniteSecurityTruststoreJsonQueryKey() {
  return ['libs', '/libs/granite/security/truststore.json'] as const
}

export function getLibsGraniteSecurityTruststoreJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.libs.granite.security)['truststore.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.libs.granite.security)['truststore.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.libs.granite.security)['truststore.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.libs.granite.security)['truststore.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getLibsGraniteSecurityTruststoreJsonQueryKey>
  >({
    queryKey: getLibsGraniteSecurityTruststoreJsonQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.libs.granite.security['truststore.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createLibsGraniteSecurityTruststoreJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.libs.granite.security)['truststore.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.libs.granite.security)['truststore.json']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.libs.granite.security)['truststore.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getLibsGraniteSecurityTruststoreJsonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.libs.granite.security)['truststore.json']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getLibsGraniteSecurityTruststoreJsonQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostLibsReplicationTreeactivationHtmlMutationKey() {
  return ['libs', '/libs/replication/treeactivation.html', 'POST'] as const
}

export function getPostLibsReplicationTreeactivationHtmlMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.libs.replication)['treeactivation.html']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<(typeof client.libs.replication)['treeactivation.html']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<(typeof client.libs.replication)['treeactivation.html']['post']>[0]
      options: Parameters<(typeof client.libs.replication)['treeactivation.html']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostLibsReplicationTreeactivationHtmlMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.libs.replication['treeactivation.html'].post(
        body,
        options,
      )
      if (error) throw error
      return data
    },
  })
}

export function createPostLibsReplicationTreeactivationHtml<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.libs.replication)['treeactivation.html']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<(typeof client.libs.replication)['treeactivation.html']['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<(typeof client.libs.replication)['treeactivation.html']['post']>[0]
            options: Parameters<(typeof client.libs.replication)['treeactivation.html']['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostLibsReplicationTreeactivationHtmlMutationOptions<
      TError,
      TOnMutateResult
    >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSystemConsoleBundlesNameMutationKey() {
  return ['system', '/system/console/bundles/{name}', 'POST'] as const
}

export function getPostSystemConsoleBundlesNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.system.console.bundles>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.system.console.bundles>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.system.console.bundles>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.system.console.bundles>['post']>[0]
      options: Parameters<ReturnType<typeof client.system.console.bundles>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSystemConsoleBundlesNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.system.console.bundles(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSystemConsoleBundlesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.system.console.bundles>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client.system.console.bundles>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<typeof client.system.console.bundles>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client.system.console.bundles>['post']>[0]
            options: Parameters<ReturnType<typeof client.system.console.bundles>['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostSystemConsoleBundlesNameMutationOptions<
      TError,
      TOnMutateResult
    >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSystemConsoleConfigMgrQueryKey() {
  return ['system', '/system/console/configMgr'] as const
}

export function getSystemConsoleConfigMgrQueryOptions<
  TData = Extract<
    Awaited<ReturnType<typeof client.system.console.configMgr.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.console.configMgr.get>>['error'], null>,
>(options?: Parameters<typeof client.system.console.configMgr.get>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<typeof client.system.console.configMgr.get>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSystemConsoleConfigMgrQueryKey>
  >({
    queryKey: getSystemConsoleConfigMgrQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.system.console.configMgr.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSystemConsoleConfigMgr<
  TData = Extract<
    Awaited<ReturnType<typeof client.system.console.configMgr.get>>,
    { error: null }
  >['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.console.configMgr.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<typeof client.system.console.configMgr.get>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSystemConsoleConfigMgrQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.system.console.configMgr.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSystemConsoleConfigMgrQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getPostSystemConsoleConfigMgrComAdobeGraniteAuthSamlSamlAuthenticationHandlerMutationKey() {
  return [
    'system',
    '/system/console/configMgr/com.adobe.granite.auth.saml.SamlAuthenticationHandler',
    'POST',
  ] as const
}

export function getPostSystemConsoleConfigMgrComAdobeGraniteAuthSamlSamlAuthenticationHandlerMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.system.console.configMgr)['com.adobe.granite.auth.saml.SamlAuthenticationHandler']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>() {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.system.console.configMgr)['com.adobe.granite.auth.saml.SamlAuthenticationHandler']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        (typeof client.system.console.configMgr)['com.adobe.granite.auth.saml.SamlAuthenticationHandler']['post']
      >[0]
      options?: Parameters<
        (typeof client.system.console.configMgr)['com.adobe.granite.auth.saml.SamlAuthenticationHandler']['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey:
      getPostSystemConsoleConfigMgrComAdobeGraniteAuthSamlSamlAuthenticationHandlerMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.system.console.configMgr[
        'com.adobe.granite.auth.saml.SamlAuthenticationHandler'
      ].post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSystemConsoleConfigMgrComAdobeGraniteAuthSamlSamlAuthenticationHandler<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.system.console.configMgr)['com.adobe.granite.auth.saml.SamlAuthenticationHandler']['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                (typeof client.system.console.configMgr)['com.adobe.granite.auth.saml.SamlAuthenticationHandler']['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              (typeof client.system.console.configMgr)['com.adobe.granite.auth.saml.SamlAuthenticationHandler']['post']
            >[0]
            options?: Parameters<
              (typeof client.system.console.configMgr)['com.adobe.granite.auth.saml.SamlAuthenticationHandler']['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostSystemConsoleConfigMgrComAdobeGraniteAuthSamlSamlAuthenticationHandlerMutationOptions<
        TError,
        TOnMutateResult
      >()
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPostSystemConsoleJmxComAdobeGraniteTypeRepositoryOpActionMutationKey() {
  return [
    'system',
    '/system/console/jmx/com.adobe.granite:type=Repository/op/{action}',
    'POST',
  ] as const
}

export function getPostSystemConsoleJmxComAdobeGraniteTypeRepositoryOpActionMutationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.system.console.jmx)['com.adobe.granite:type=Repository']['op']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<
    (typeof client.system.console.jmx)['com.adobe.granite:type=Repository']['op']
  >[0],
) {
  return mutationOptions<
    Extract<
      Awaited<
        ReturnType<
          ReturnType<
            (typeof client.system.console.jmx)['com.adobe.granite:type=Repository']['op']
          >['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<
        ReturnType<
          (typeof client.system.console.jmx)['com.adobe.granite:type=Repository']['op']
        >['post']
      >[0]
      options?: Parameters<
        ReturnType<
          (typeof client.system.console.jmx)['com.adobe.granite:type=Repository']['op']
        >['post']
      >[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostSystemConsoleJmxComAdobeGraniteTypeRepositoryOpActionMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.system.console.jmx['com.adobe.granite:type=Repository']
        .op(params)
        .post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostSystemConsoleJmxComAdobeGraniteTypeRepositoryOpAction<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.system.console.jmx)['com.adobe.granite:type=Repository']['op']
        >['post']
      >
    >['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<
    (typeof client.system.console.jmx)['com.adobe.granite:type=Repository']['op']
  >[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<
              ReturnType<
                ReturnType<
                  (typeof client.system.console.jmx)['com.adobe.granite:type=Repository']['op']
                >['post']
              >
            >,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<
              ReturnType<
                (typeof client.system.console.jmx)['com.adobe.granite:type=Repository']['op']
              >['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.system.console.jmx)['com.adobe.granite:type=Repository']['op']
              >['post']
            >[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults =
      getPostSystemConsoleJmxComAdobeGraniteTypeRepositoryOpActionMutationOptions<
        TError,
        TOnMutateResult
      >(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getSystemConsoleStatusProductinfoJsonQueryKey() {
  return ['system', '/system/console/status-productinfo.json'] as const
}

export function getSystemConsoleStatusProductinfoJsonQueryOptions<
  TData = Extract<
    Awaited<ReturnType<(typeof client.system.console)['status-productinfo.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.system.console)['status-productinfo.json']['get']>>['error'],
    null
  >,
>(options?: Parameters<(typeof client.system.console)['status-productinfo.json']['get']>[0]) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<(typeof client.system.console)['status-productinfo.json']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getSystemConsoleStatusProductinfoJsonQueryKey>
  >({
    queryKey: getSystemConsoleStatusProductinfoJsonQueryKey(),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.system.console['status-productinfo.json'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSystemConsoleStatusProductinfoJson<
  TData = Extract<
    Awaited<ReturnType<(typeof client.system.console)['status-productinfo.json']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<(typeof client.system.console)['status-productinfo.json']['get']>>['error'],
    null
  >,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<(typeof client.system.console)['status-productinfo.json']['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getSystemConsoleStatusProductinfoJsonQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<(typeof client.system.console)['status-productinfo.json']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getSystemConsoleStatusProductinfoJsonQueryOptions<TData, TError>(clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getSystemHealthQueryKey(options?: Parameters<typeof client.system.health.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['system', '/system/health', keyArgs] as const
}

export function getSystemHealthQueryOptions<
  TData = Extract<Awaited<ReturnType<typeof client.system.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.health.get>>['error'], null>,
>(options?: Parameters<typeof client.system.health.get>[0]) {
  return queryOptions<
    Extract<Awaited<ReturnType<typeof client.system.health.get>>, { error: null }>['data'],
    TError,
    TData,
    ReturnType<typeof getSystemHealthQueryKey>
  >({
    queryKey: getSystemHealthQueryKey(options),
    queryFn: async ({ signal }) => {
      const { data, error } = await client.system.health.get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createSystemHealth<
  TData = Extract<Awaited<ReturnType<typeof client.system.health.get>>, { error: null }>['data'],
  TError = Exclude<Awaited<ReturnType<typeof client.system.health.get>>['error'], null>,
>(
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<Awaited<ReturnType<typeof client.system.health.get>>, { error: null }>['data'],
          TError,
          TData,
          ReturnType<typeof getSystemHealthQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<typeof client.system.health.get>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return { ...getSystemHealthQueryOptions<TData, TError>(clientOptions), ...query }
  }, queryClient)
}

export function getIntermediatePathAuthorizableIdKeystoreStoreP12QueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
) {
  return [
    '{intermediatePath}',
    '/{intermediatePath}/{authorizableId}/keystore/store.p12',
    params,
    params2,
  ] as const
}

export function getIntermediatePathAuthorizableIdKeystoreStoreP12QueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['keystore']['store.p12']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['keystore']['store.p12']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>>['keystore']['store.p12']['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['keystore']['store.p12']['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getIntermediatePathAuthorizableIdKeystoreStoreP12QueryKey>
  >({
    queryKey: getIntermediatePathAuthorizableIdKeystoreStoreP12QueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).keystore['store.p12'].get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createIntermediatePathAuthorizableIdKeystoreStoreP12<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['keystore']['store.p12']['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['keystore']['store.p12']['get']>
    >['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<
              ReturnType<ReturnType<ReturnType<typeof client>>['keystore']['store.p12']['get']>
            >,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getIntermediatePathAuthorizableIdKeystoreStoreP12QueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>>['keystore']['store.p12']['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getIntermediatePathAuthorizableIdKeystoreStoreP12QueryOptions<TData, TError>(
        params(),
        params2(),
        clientOptions,
      ),
      ...query,
    }
  }, queryClient)
}

export function getPostPathIndexMutationKey() {
  return ['{path}', '/{path}/', 'POST'] as const
}

export function getPostPathIndexMutationOptions<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0]) {
  return mutationOptions<
    Extract<Awaited<ReturnType<ReturnType<typeof client>['post']>>, { error: null }>['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client>['post']>[0]
      options: Parameters<ReturnType<typeof client>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPathIndexMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPathIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['post']>>['error'], null>,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<Awaited<ReturnType<ReturnType<typeof client>['post']>>, { error: null }>['data'],
          TError,
          {
            body?: Parameters<ReturnType<typeof client>['post']>[0]
            options: Parameters<ReturnType<typeof client>['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPathIndexMutationOptions<TError, TOnMutateResult>(params())
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getPathNameQueryKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
) {
  return ['{path}', '/{path}/{name}', params, params2] as const
}

export function getPathNameQueryOptions<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0],
) {
  return queryOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
      { error: null }
    >['data'],
    TError,
    TData,
    ReturnType<typeof getPathNameQueryKey>
  >({
    queryKey: getPathNameQueryKey(params, params2),
    queryFn: async ({ signal }) => {
      const { data, error } = await client(params)(params2).get({
        ...options,
        fetch: { ...options?.fetch, signal },
      })
      if (error) throw error
      return data
    },
  })
}

export function createPathName<
  TData = Extract<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
    { error: null }
  >['data'],
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    query?: Omit<
      ReturnType<
        UndefinedInitialDataOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
            { error: null }
          >['data'],
          TError,
          TData,
          ReturnType<typeof getPathNameQueryKey>
        >
      >,
      'queryKey' | 'queryFn'
    >
    options?: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
  queryClient?: () => QueryClient,
) {
  return createQuery(() => {
    const { query, options: clientOptions } = options?.() ?? {}
    return {
      ...getPathNameQueryOptions<TData, TError>(params(), params2(), clientOptions),
      ...query,
    }
  }, queryClient)
}

export function getPostPathNameMutationKey() {
  return ['{path}', '/{path}/{name}', 'POST'] as const
}

export function getPostPathNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body: Parameters<ReturnType<ReturnType<typeof client>>['post']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>>['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostPathNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createPostPathName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>,
            { error: null }
          >['data'],
          TError,
          {
            body: Parameters<ReturnType<ReturnType<typeof client>>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>>['post']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getPostPathNameMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}

export function getDeletePathNameMutationKey() {
  return ['{path}', '/{path}/{name}', 'DELETE'] as const
}

export function getDeletePathNameMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client>[0], params2: Parameters<ReturnType<typeof client>>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['delete']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<ReturnType<typeof client>>['delete']>[0]
      options?: Parameters<ReturnType<ReturnType<typeof client>>['delete']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getDeletePathNameMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client(params)(params2).delete(body, options)
      if (error) throw error
      return data
    },
  })
}

export function createDeletePathName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['delete']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: () => Parameters<typeof client>[0],
  params2: () => Parameters<ReturnType<typeof client>>[0],
  options?: () => {
    mutation?: Omit<
      ReturnType<
        CreateMutationOptions<
          Extract<
            Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['delete']>>,
            { error: null }
          >['data'],
          TError,
          {
            body?: Parameters<ReturnType<ReturnType<typeof client>>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>>['delete']>[1]
          },
          TOnMutateResult
        >
      >,
      'mutationFn'
    >
  },
  queryClient?: () => QueryClient,
) {
  return createMutation(() => {
    const { mutation } = options?.() ?? {}
    const mutationDefaults = getDeletePathNameMutationOptions<TError, TOnMutateResult>(
      params(),
      params2(),
    )
    return {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    }
  }, queryClient)
}
