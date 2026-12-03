import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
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

export function getPostCqactionsHtmlKey() {
  return ['.cqactions.html', '/.cqactions.html', 'POST'] as const
}

export function usePostCqactionsHtml<
  TError = Exclude<Awaited<ReturnType<(typeof client)['.cqactions.html']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client)['.cqactions.html']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client)['.cqactions.html']['post']>[0]
      options: Parameters<(typeof client)['.cqactions.html']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCqactionsHtmlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client)['.cqactions.html']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client)['.cqactions.html']['post']>[0]
        options: Parameters<(typeof client)['.cqactions.html']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client)['.cqactions.html']['post']>[0]
            options: Parameters<(typeof client)['.cqactions.html']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client['.cqactions.html'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAppsSystemConfigComAdobeGraniteAuthSamlSamlAuthenticationHandlerConfigKey() {
  return [
    'apps',
    '/apps/system/config/com.adobe.granite.auth.saml.SamlAuthenticationHandler.config',
    'POST',
  ] as const
}

export function usePostAppsSystemConfigComAdobeGraniteAuthSamlSamlAuthenticationHandlerConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apps.system.config)['com.adobe.granite.auth.saml.SamlAuthenticationHandler.config']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apps.system.config)['com.adobe.granite.auth.saml.SamlAuthenticationHandler.config']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client.apps.system.config)['com.adobe.granite.auth.saml.SamlAuthenticationHandler.config']['post']
      >[0]
      options?: Parameters<
        (typeof client.apps.system.config)['com.adobe.granite.auth.saml.SamlAuthenticationHandler.config']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostAppsSystemConfigComAdobeGraniteAuthSamlSamlAuthenticationHandlerConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apps.system.config)['com.adobe.granite.auth.saml.SamlAuthenticationHandler.config']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client.apps.system.config)['com.adobe.granite.auth.saml.SamlAuthenticationHandler.config']['post']
        >[0]
        options?: Parameters<
          (typeof client.apps.system.config)['com.adobe.granite.auth.saml.SamlAuthenticationHandler.config']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              (typeof client.apps.system.config)['com.adobe.granite.auth.saml.SamlAuthenticationHandler.config']['post']
            >[0]
            options?: Parameters<
              (typeof client.apps.system.config)['com.adobe.granite.auth.saml.SamlAuthenticationHandler.config']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apps.system.config[
          'com.adobe.granite.auth.saml.SamlAuthenticationHandler.config'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAppsSystemConfigComShinesolutionsAemPasswordresetActivatorKey() {
  return [
    'apps',
    '/apps/system/config/com.shinesolutions.aem.passwordreset.Activator',
    'POST',
  ] as const
}

export function usePostAppsSystemConfigComShinesolutionsAemPasswordresetActivator<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apps.system.config)['com.shinesolutions.aem.passwordreset.Activator']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apps.system.config)['com.shinesolutions.aem.passwordreset.Activator']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client.apps.system.config)['com.shinesolutions.aem.passwordreset.Activator']['post']
      >[0]
      options?: Parameters<
        (typeof client.apps.system.config)['com.shinesolutions.aem.passwordreset.Activator']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppsSystemConfigComShinesolutionsAemPasswordresetActivatorKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apps.system.config)['com.shinesolutions.aem.passwordreset.Activator']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client.apps.system.config)['com.shinesolutions.aem.passwordreset.Activator']['post']
        >[0]
        options?: Parameters<
          (typeof client.apps.system.config)['com.shinesolutions.aem.passwordreset.Activator']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              (typeof client.apps.system.config)['com.shinesolutions.aem.passwordreset.Activator']['post']
            >[0]
            options?: Parameters<
              (typeof client.apps.system.config)['com.shinesolutions.aem.passwordreset.Activator']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apps.system.config[
          'com.shinesolutions.aem.passwordreset.Activator'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAppsSystemConfigComShinesolutionsHealthcheckHcImplActiveBundleHealthCheckKey() {
  return [
    'apps',
    '/apps/system/config/com.shinesolutions.healthcheck.hc.impl.ActiveBundleHealthCheck',
    'POST',
  ] as const
}

export function usePostAppsSystemConfigComShinesolutionsHealthcheckHcImplActiveBundleHealthCheck<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apps.system.config)['com.shinesolutions.healthcheck.hc.impl.ActiveBundleHealthCheck']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apps.system.config)['com.shinesolutions.healthcheck.hc.impl.ActiveBundleHealthCheck']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client.apps.system.config)['com.shinesolutions.healthcheck.hc.impl.ActiveBundleHealthCheck']['post']
      >[0]
      options?: Parameters<
        (typeof client.apps.system.config)['com.shinesolutions.healthcheck.hc.impl.ActiveBundleHealthCheck']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostAppsSystemConfigComShinesolutionsHealthcheckHcImplActiveBundleHealthCheckKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apps.system.config)['com.shinesolutions.healthcheck.hc.impl.ActiveBundleHealthCheck']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client.apps.system.config)['com.shinesolutions.healthcheck.hc.impl.ActiveBundleHealthCheck']['post']
        >[0]
        options?: Parameters<
          (typeof client.apps.system.config)['com.shinesolutions.healthcheck.hc.impl.ActiveBundleHealthCheck']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              (typeof client.apps.system.config)['com.shinesolutions.healthcheck.hc.impl.ActiveBundleHealthCheck']['post']
            >[0]
            options?: Parameters<
              (typeof client.apps.system.config)['com.shinesolutions.healthcheck.hc.impl.ActiveBundleHealthCheck']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apps.system.config[
          'com.shinesolutions.healthcheck.hc.impl.ActiveBundleHealthCheck'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAppsSystemConfigOrgApacheFelixHttpKey() {
  return ['apps', '/apps/system/config/org.apache.felix.http', 'POST'] as const
}

export function usePostAppsSystemConfigOrgApacheFelixHttp<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.apps.system.config)['org.apache.felix.http']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.apps.system.config)['org.apache.felix.http']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.apps.system.config)['org.apache.felix.http']['post']>[0]
      options?: Parameters<(typeof client.apps.system.config)['org.apache.felix.http']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppsSystemConfigOrgApacheFelixHttpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.apps.system.config)['org.apache.felix.http']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.apps.system.config)['org.apache.felix.http']['post']>[0]
        options?: Parameters<(typeof client.apps.system.config)['org.apache.felix.http']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              (typeof client.apps.system.config)['org.apache.felix.http']['post']
            >[0]
            options?: Parameters<
              (typeof client.apps.system.config)['org.apache.felix.http']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apps.system.config['org.apache.felix.http'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAppsSystemConfigOrgApacheHttpProxyconfiguratorConfigKey() {
  return ['apps', '/apps/system/config/org.apache.http.proxyconfigurator.config', 'POST'] as const
}

export function usePostAppsSystemConfigOrgApacheHttpProxyconfiguratorConfig<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apps.system.config)['org.apache.http.proxyconfigurator.config']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apps.system.config)['org.apache.http.proxyconfigurator.config']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client.apps.system.config)['org.apache.http.proxyconfigurator.config']['post']
      >[0]
      options?: Parameters<
        (typeof client.apps.system.config)['org.apache.http.proxyconfigurator.config']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppsSystemConfigOrgApacheHttpProxyconfiguratorConfigKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apps.system.config)['org.apache.http.proxyconfigurator.config']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client.apps.system.config)['org.apache.http.proxyconfigurator.config']['post']
        >[0]
        options?: Parameters<
          (typeof client.apps.system.config)['org.apache.http.proxyconfigurator.config']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              (typeof client.apps.system.config)['org.apache.http.proxyconfigurator.config']['post']
            >[0]
            options?: Parameters<
              (typeof client.apps.system.config)['org.apache.http.proxyconfigurator.config']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apps.system.config[
          'org.apache.http.proxyconfigurator.config'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAppsSystemConfigOrgApacheSlingJcrDavexImplServletsSlingDavExServletKey() {
  return [
    'apps',
    '/apps/system/config/org.apache.sling.jcr.davex.impl.servlets.SlingDavExServlet',
    'POST',
  ] as const
}

export function usePostAppsSystemConfigOrgApacheSlingJcrDavexImplServletsSlingDavExServlet<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apps.system.config)['org.apache.sling.jcr.davex.impl.servlets.SlingDavExServlet']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apps.system.config)['org.apache.sling.jcr.davex.impl.servlets.SlingDavExServlet']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client.apps.system.config)['org.apache.sling.jcr.davex.impl.servlets.SlingDavExServlet']['post']
      >[0]
      options?: Parameters<
        (typeof client.apps.system.config)['org.apache.sling.jcr.davex.impl.servlets.SlingDavExServlet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostAppsSystemConfigOrgApacheSlingJcrDavexImplServletsSlingDavExServletKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apps.system.config)['org.apache.sling.jcr.davex.impl.servlets.SlingDavExServlet']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client.apps.system.config)['org.apache.sling.jcr.davex.impl.servlets.SlingDavExServlet']['post']
        >[0]
        options?: Parameters<
          (typeof client.apps.system.config)['org.apache.sling.jcr.davex.impl.servlets.SlingDavExServlet']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              (typeof client.apps.system.config)['org.apache.sling.jcr.davex.impl.servlets.SlingDavExServlet']['post']
            >[0]
            options?: Parameters<
              (typeof client.apps.system.config)['org.apache.sling.jcr.davex.impl.servlets.SlingDavExServlet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apps.system.config[
          'org.apache.sling.jcr.davex.impl.servlets.SlingDavExServlet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAppsSystemConfigOrgApacheSlingSecurityImplReferrerFilterKey() {
  return [
    'apps',
    '/apps/system/config/org.apache.sling.security.impl.ReferrerFilter',
    'POST',
  ] as const
}

export function usePostAppsSystemConfigOrgApacheSlingSecurityImplReferrerFilter<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apps.system.config)['org.apache.sling.security.impl.ReferrerFilter']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apps.system.config)['org.apache.sling.security.impl.ReferrerFilter']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client.apps.system.config)['org.apache.sling.security.impl.ReferrerFilter']['post']
      >[0]
      options?: Parameters<
        (typeof client.apps.system.config)['org.apache.sling.security.impl.ReferrerFilter']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppsSystemConfigOrgApacheSlingSecurityImplReferrerFilterKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apps.system.config)['org.apache.sling.security.impl.ReferrerFilter']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client.apps.system.config)['org.apache.sling.security.impl.ReferrerFilter']['post']
        >[0]
        options?: Parameters<
          (typeof client.apps.system.config)['org.apache.sling.security.impl.ReferrerFilter']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              (typeof client.apps.system.config)['org.apache.sling.security.impl.ReferrerFilter']['post']
            >[0]
            options?: Parameters<
              (typeof client.apps.system.config)['org.apache.sling.security.impl.ReferrerFilter']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apps.system.config[
          'org.apache.sling.security.impl.ReferrerFilter'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAppsSystemConfigOrgApacheSlingServletsGetDefaultGetServletKey() {
  return [
    'apps',
    '/apps/system/config/org.apache.sling.servlets.get.DefaultGetServlet',
    'POST',
  ] as const
}

export function usePostAppsSystemConfigOrgApacheSlingServletsGetDefaultGetServlet<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.apps.system.config)['org.apache.sling.servlets.get.DefaultGetServlet']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.apps.system.config)['org.apache.sling.servlets.get.DefaultGetServlet']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client.apps.system.config)['org.apache.sling.servlets.get.DefaultGetServlet']['post']
      >[0]
      options?: Parameters<
        (typeof client.apps.system.config)['org.apache.sling.servlets.get.DefaultGetServlet']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppsSystemConfigOrgApacheSlingServletsGetDefaultGetServletKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.apps.system.config)['org.apache.sling.servlets.get.DefaultGetServlet']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client.apps.system.config)['org.apache.sling.servlets.get.DefaultGetServlet']['post']
        >[0]
        options?: Parameters<
          (typeof client.apps.system.config)['org.apache.sling.servlets.get.DefaultGetServlet']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              (typeof client.apps.system.config)['org.apache.sling.servlets.get.DefaultGetServlet']['post']
            >[0]
            options?: Parameters<
              (typeof client.apps.system.config)['org.apache.sling.servlets.get.DefaultGetServlet']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.apps.system.config[
          'org.apache.sling.servlets.get.DefaultGetServlet'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostAppsSystemConfigConfigNodeNameKey() {
  return ['apps', '/apps/system/config/{configNodeName}', 'POST'] as const
}

export function usePostAppsSystemConfigConfigNodeName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.apps.system.config>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.apps.system.config>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apps.system.config>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.apps.system.config>['post']>[0]
        options?: Parameters<ReturnType<typeof client.apps.system.config>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppsSystemConfigConfigNodeNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.apps.system.config>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.apps.system.config>['post']>[0]
        options?: Parameters<ReturnType<typeof client.apps.system.config>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.apps.system.config>['post']>[0]
            options?: Parameters<ReturnType<typeof client.apps.system.config>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.apps.system.config(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetBinQuerybuilderJsonKey(
  options: Parameters<(typeof client.bin)['querybuilder.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['bin', '/bin/querybuilder.json', keyArgs] as const
}

export function useGetBinQuerybuilderJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.bin)['querybuilder.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.bin)['querybuilder.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.bin)['querybuilder.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBinQuerybuilderJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.bin)['querybuilder.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bin['querybuilder.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetBinQuerybuilderJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.bin)['querybuilder.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.bin)['querybuilder.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.bin)['querybuilder.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetBinQuerybuilderJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.bin)['querybuilder.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.bin['querybuilder.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostBinQuerybuilderJsonKey() {
  return ['bin', '/bin/querybuilder.json', 'POST'] as const
}

export function usePostBinQuerybuilderJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.bin)['querybuilder.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.bin)['querybuilder.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.bin)['querybuilder.json']['post']>[0]
      options: Parameters<(typeof client.bin)['querybuilder.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostBinQuerybuilderJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.bin)['querybuilder.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.bin)['querybuilder.json']['post']>[0]
        options: Parameters<(typeof client.bin)['querybuilder.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.bin)['querybuilder.json']['post']>[0]
            options: Parameters<(typeof client.bin)['querybuilder.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.bin['querybuilder.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCrxExplorerUiSetpasswordJspKey() {
  return ['crx', '/crx/explorer/ui/setpassword.jsp', 'POST'] as const
}

export function usePostCrxExplorerUiSetpasswordJsp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crx.explorer.ui)['setpassword.jsp']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.crx.explorer.ui)['setpassword.jsp']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.crx.explorer.ui)['setpassword.jsp']['post']>[0]
      options: Parameters<(typeof client.crx.explorer.ui)['setpassword.jsp']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrxExplorerUiSetpasswordJspKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.crx.explorer.ui)['setpassword.jsp']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.crx.explorer.ui)['setpassword.jsp']['post']>[0]
        options: Parameters<(typeof client.crx.explorer.ui)['setpassword.jsp']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.crx.explorer.ui)['setpassword.jsp']['post']>[0]
            options: Parameters<(typeof client.crx.explorer.ui)['setpassword.jsp']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.crx.explorer.ui['setpassword.jsp'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCrxPackmgrInstallstatusJspKey() {
  return ['crx', '/crx/packmgr/installstatus.jsp'] as const
}

export function useGetCrxPackmgrInstallstatusJsp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crx.packmgr)['installstatus.jsp']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.crx.packmgr)['installstatus.jsp']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.crx.packmgr)['installstatus.jsp']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrxPackmgrInstallstatusJspKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.crx.packmgr)['installstatus.jsp']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crx.packmgr['installstatus.jsp'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrxPackmgrInstallstatusJsp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crx.packmgr)['installstatus.jsp']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.crx.packmgr)['installstatus.jsp']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.crx.packmgr)['installstatus.jsp']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrxPackmgrInstallstatusJspKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.crx.packmgr)['installstatus.jsp']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crx.packmgr['installstatus.jsp'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCrxPackmgrServiceJspKey() {
  return ['crx', '/crx/packmgr/service.jsp', 'POST'] as const
}

export function usePostCrxPackmgrServiceJsp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crx.packmgr)['service.jsp']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.crx.packmgr)['service.jsp']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.crx.packmgr)['service.jsp']['post']>[0]
      options: Parameters<(typeof client.crx.packmgr)['service.jsp']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrxPackmgrServiceJspKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.crx.packmgr)['service.jsp']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.crx.packmgr)['service.jsp']['post']>[0]
        options: Parameters<(typeof client.crx.packmgr)['service.jsp']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.crx.packmgr)['service.jsp']['post']>[0]
            options: Parameters<(typeof client.crx.packmgr)['service.jsp']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.crx.packmgr['service.jsp'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostCrxPackmgrServiceJsonPathKey() {
  return ['crx', '/crx/packmgr/service/.json/{path}', 'POST'] as const
}

export function usePostCrxPackmgrServiceJsonPath<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.crx.packmgr.service)['.json']>['post']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.crx.packmgr.service)['.json']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.crx.packmgr.service)['.json']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.crx.packmgr.service)['.json']>['post']>[0]
        options: Parameters<ReturnType<(typeof client.crx.packmgr.service)['.json']>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrxPackmgrServiceJsonPathKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.crx.packmgr.service)['.json']>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.crx.packmgr.service)['.json']>['post']>[0]
        options: Parameters<ReturnType<(typeof client.crx.packmgr.service)['.json']>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.crx.packmgr.service)['.json']>['post']>[0]
            options: Parameters<ReturnType<(typeof client.crx.packmgr.service)['.json']>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.crx.packmgr.service['.json'](params).post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCrxPackmgrServiceScriptHtmlKey() {
  return ['crx', '/crx/packmgr/service/script.html'] as const
}

export function useGetCrxPackmgrServiceScriptHtml<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crx.packmgr.service)['script.html']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.crx.packmgr.service)['script.html']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.crx.packmgr.service)['script.html']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrxPackmgrServiceScriptHtmlKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.crx.packmgr.service)['script.html']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crx.packmgr.service['script.html'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrxPackmgrServiceScriptHtml<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crx.packmgr.service)['script.html']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.crx.packmgr.service)['script.html']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.crx.packmgr.service)['script.html']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrxPackmgrServiceScriptHtmlKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.crx.packmgr.service)['script.html']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.crx.packmgr.service['script.html'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostCrxPackmgrUpdateJspKey() {
  return ['crx', '/crx/packmgr/update.jsp', 'POST'] as const
}

export function usePostCrxPackmgrUpdateJsp<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.crx.packmgr)['update.jsp']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.crx.packmgr)['update.jsp']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.crx.packmgr)['update.jsp']['post']>[0]
      options: Parameters<(typeof client.crx.packmgr)['update.jsp']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostCrxPackmgrUpdateJspKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.crx.packmgr)['update.jsp']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.crx.packmgr)['update.jsp']['post']>[0]
        options: Parameters<(typeof client.crx.packmgr)['update.jsp']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.crx.packmgr)['update.jsp']['post']>[0]
            options: Parameters<(typeof client.crx.packmgr)['update.jsp']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.crx.packmgr['update.jsp'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetCrxServerCrxDefaultJcrRoot1JsonKey() {
  return ['crx', '/crx/server/crx.default/jcr:root/.1.json'] as const
}

export function useGetCrxServerCrxDefaultJcrRoot1Json<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crx.server)['crx.default']['jcr:root']['.1.json']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.crx.server)['crx.default']['jcr:root']['.1.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.crx.server)['crx.default']['jcr:root']['.1.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrxServerCrxDefaultJcrRoot1JsonKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.crx.server)['crx.default']['jcr:root']['.1.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.crx.server['crx.default']['jcr:root']['.1.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetCrxServerCrxDefaultJcrRoot1Json<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.crx.server)['crx.default']['jcr:root']['.1.json']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.crx.server)['crx.default']['jcr:root']['.1.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.crx.server)['crx.default']['jcr:root']['.1.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetCrxServerCrxDefaultJcrRoot1JsonKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.crx.server)['crx.default']['jcr:root']['.1.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.crx.server['crx.default']['jcr:root']['.1.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostEtcTruststoreKey() {
  return ['etc', '/etc/truststore', 'POST'] as const
}

export function usePostEtcTruststore<
  TError = Exclude<Awaited<ReturnType<typeof client.etc.truststore.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.etc.truststore.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.etc.truststore.post>[0]
      options?: Parameters<typeof client.etc.truststore.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostEtcTruststoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.etc.truststore.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.etc.truststore.post>[0]
        options?: Parameters<typeof client.etc.truststore.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.etc.truststore.post>[0]
            options?: Parameters<typeof client.etc.truststore.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.etc.truststore.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetEtcTruststoreTruststoreP12Key() {
  return ['etc', '/etc/truststore/truststore.p12'] as const
}

export function useGetEtcTruststoreTruststoreP12<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.etc.truststore)['truststore.p12']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.etc.truststore)['truststore.p12']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.etc.truststore)['truststore.p12']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEtcTruststoreTruststoreP12Key()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.etc.truststore)['truststore.p12']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.etc.truststore['truststore.p12'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetEtcTruststoreTruststoreP12<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.etc.truststore)['truststore.p12']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.etc.truststore)['truststore.p12']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.etc.truststore)['truststore.p12']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetEtcTruststoreTruststoreP12Key()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.etc.truststore)['truststore.p12']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.etc.truststore['truststore.p12'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetLibsGraniteCoreContentLoginHtmlKey() {
  return ['libs', '/libs/granite/core/content/login.html'] as const
}

export function useGetLibsGraniteCoreContentLoginHtml<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.libs.granite.core.content)['login.html']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.libs.granite.core.content)['login.html']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.libs.granite.core.content)['login.html']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLibsGraniteCoreContentLoginHtmlKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.libs.granite.core.content)['login.html']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.libs.granite.core.content['login.html'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLibsGraniteCoreContentLoginHtml<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.libs.granite.core.content)['login.html']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.libs.granite.core.content)['login.html']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.libs.granite.core.content)['login.html']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLibsGraniteCoreContentLoginHtmlKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.libs.granite.core.content)['login.html']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.libs.granite.core.content['login.html'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLibsGraniteSecurityPostAuthorizablesKey() {
  return ['libs', '/libs/granite/security/post/authorizables', 'POST'] as const
}

export function usePostLibsGraniteSecurityPostAuthorizables<
  TError = Exclude<
    Awaited<ReturnType<typeof client.libs.granite.security.post.authorizables.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.libs.granite.security.post.authorizables.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<typeof client.libs.granite.security.post.authorizables.post>[0]
      options: Parameters<typeof client.libs.granite.security.post.authorizables.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLibsGraniteSecurityPostAuthorizablesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.libs.granite.security.post.authorizables.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<typeof client.libs.granite.security.post.authorizables.post>[0]
        options: Parameters<typeof client.libs.granite.security.post.authorizables.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<typeof client.libs.granite.security.post.authorizables.post>[0]
            options: Parameters<typeof client.libs.granite.security.post.authorizables.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.libs.granite.security.post.authorizables.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLibsGraniteSecurityPostSslSetupHtmlKey() {
  return ['libs', '/libs/granite/security/post/sslSetup.html', 'POST'] as const
}

export function usePostLibsGraniteSecurityPostSslSetupHtml<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.libs.granite.security.post)['sslSetup.html']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.libs.granite.security.post)['sslSetup.html']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.libs.granite.security.post)['sslSetup.html']['post']>[0]
      options: Parameters<(typeof client.libs.granite.security.post)['sslSetup.html']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLibsGraniteSecurityPostSslSetupHtmlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.libs.granite.security.post)['sslSetup.html']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.libs.granite.security.post)['sslSetup.html']['post']>[0]
        options: Parameters<(typeof client.libs.granite.security.post)['sslSetup.html']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.libs.granite.security.post)['sslSetup.html']['post']>[0]
            options: Parameters<
              (typeof client.libs.granite.security.post)['sslSetup.html']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.libs.granite.security.post['sslSetup.html'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostLibsGraniteSecurityPostTruststoreKey() {
  return ['libs', '/libs/granite/security/post/truststore', 'POST'] as const
}

export function usePostLibsGraniteSecurityPostTruststore<
  TError = Exclude<
    Awaited<ReturnType<typeof client.libs.granite.security.post.truststore.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.libs.granite.security.post.truststore.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.libs.granite.security.post.truststore.post>[0]
      options?: Parameters<typeof client.libs.granite.security.post.truststore.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLibsGraniteSecurityPostTruststoreKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.libs.granite.security.post.truststore.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.libs.granite.security.post.truststore.post>[0]
        options?: Parameters<typeof client.libs.granite.security.post.truststore.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.libs.granite.security.post.truststore.post>[0]
            options?: Parameters<typeof client.libs.granite.security.post.truststore.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.libs.granite.security.post.truststore.post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetLibsGraniteSecurityTruststoreJsonKey() {
  return ['libs', '/libs/granite/security/truststore.json'] as const
}

export function useGetLibsGraniteSecurityTruststoreJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.libs.granite.security)['truststore.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.libs.granite.security)['truststore.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.libs.granite.security)['truststore.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLibsGraniteSecurityTruststoreJsonKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.libs.granite.security)['truststore.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.libs.granite.security['truststore.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetLibsGraniteSecurityTruststoreJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.libs.granite.security)['truststore.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.libs.granite.security)['truststore.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.libs.granite.security)['truststore.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetLibsGraniteSecurityTruststoreJsonKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.libs.granite.security)['truststore.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.libs.granite.security['truststore.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostLibsReplicationTreeactivationHtmlKey() {
  return ['libs', '/libs/replication/treeactivation.html', 'POST'] as const
}

export function usePostLibsReplicationTreeactivationHtml<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.libs.replication)['treeactivation.html']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.libs.replication)['treeactivation.html']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.libs.replication)['treeactivation.html']['post']>[0]
      options: Parameters<(typeof client.libs.replication)['treeactivation.html']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostLibsReplicationTreeactivationHtmlKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.libs.replication)['treeactivation.html']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.libs.replication)['treeactivation.html']['post']>[0]
        options: Parameters<(typeof client.libs.replication)['treeactivation.html']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.libs.replication)['treeactivation.html']['post']>[0]
            options: Parameters<(typeof client.libs.replication)['treeactivation.html']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.libs.replication['treeactivation.html'].post(
          arg.body,
          arg.options,
        )
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSystemConsoleBundlesNameKey() {
  return ['system', '/system/console/bundles/{name}', 'POST'] as const
}

export function usePostSystemConsoleBundlesName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.system.console.bundles>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.system.console.bundles>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.system.console.bundles>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.system.console.bundles>['post']>[0]
        options: Parameters<ReturnType<typeof client.system.console.bundles>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSystemConsoleBundlesNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.system.console.bundles>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.system.console.bundles>['post']>[0]
        options: Parameters<ReturnType<typeof client.system.console.bundles>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.system.console.bundles>['post']>[0]
            options: Parameters<ReturnType<typeof client.system.console.bundles>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.system.console
          .bundles(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSystemConsoleConfigMgrKey() {
  return ['system', '/system/console/configMgr'] as const
}

export function useGetSystemConsoleConfigMgr<
  TError = Exclude<Awaited<ReturnType<typeof client.system.console.configMgr.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.system.console.configMgr.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.system.console.configMgr.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSystemConsoleConfigMgrKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.system.console.configMgr.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.system.console.configMgr.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSystemConsoleConfigMgr<
  TError = Exclude<Awaited<ReturnType<typeof client.system.console.configMgr.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.system.console.configMgr.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.system.console.configMgr.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSystemConsoleConfigMgrKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.system.console.configMgr.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.system.console.configMgr.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostSystemConsoleConfigMgrComAdobeGraniteAuthSamlSamlAuthenticationHandlerKey() {
  return [
    'system',
    '/system/console/configMgr/com.adobe.granite.auth.saml.SamlAuthenticationHandler',
    'POST',
  ] as const
}

export function usePostSystemConsoleConfigMgrComAdobeGraniteAuthSamlSamlAuthenticationHandler<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.system.console.configMgr)['com.adobe.granite.auth.saml.SamlAuthenticationHandler']['post']
      >
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.system.console.configMgr)['com.adobe.granite.auth.saml.SamlAuthenticationHandler']['post']
        >
      >,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<
        (typeof client.system.console.configMgr)['com.adobe.granite.auth.saml.SamlAuthenticationHandler']['post']
      >[0]
      options?: Parameters<
        (typeof client.system.console.configMgr)['com.adobe.granite.auth.saml.SamlAuthenticationHandler']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostSystemConsoleConfigMgrComAdobeGraniteAuthSamlSamlAuthenticationHandlerKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.system.console.configMgr)['com.adobe.granite.auth.saml.SamlAuthenticationHandler']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          (typeof client.system.console.configMgr)['com.adobe.granite.auth.saml.SamlAuthenticationHandler']['post']
        >[0]
        options?: Parameters<
          (typeof client.system.console.configMgr)['com.adobe.granite.auth.saml.SamlAuthenticationHandler']['post']
        >[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<
              (typeof client.system.console.configMgr)['com.adobe.granite.auth.saml.SamlAuthenticationHandler']['post']
            >[0]
            options?: Parameters<
              (typeof client.system.console.configMgr)['com.adobe.granite.auth.saml.SamlAuthenticationHandler']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.system.console.configMgr[
          'com.adobe.granite.auth.saml.SamlAuthenticationHandler'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostSystemConsoleJmxComAdobeGraniteTypeRepositoryOpActionKey() {
  return [
    'system',
    '/system/console/jmx/com.adobe.granite:type=Repository/op/{action}',
    'POST',
  ] as const
}

export function usePostSystemConsoleJmxComAdobeGraniteTypeRepositoryOpAction<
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
>(
  params: Parameters<
    (typeof client.system.console.jmx)['com.adobe.granite:type=Repository']['op']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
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
      Key,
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
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostSystemConsoleJmxComAdobeGraniteTypeRepositoryOpActionKey()
  return {
    swrKey,
    ...useSWRMutation<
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
      Key,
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
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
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
          }
        },
      ) => {
        const { data, error } = await client.system.console.jmx['com.adobe.granite:type=Repository']
          .op(params)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetSystemConsoleStatusProductinfoJsonKey() {
  return ['system', '/system/console/status-productinfo.json'] as const
}

export function useGetSystemConsoleStatusProductinfoJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.system.console)['status-productinfo.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.system.console)['status-productinfo.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.system.console)['status-productinfo.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSystemConsoleStatusProductinfoJsonKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.system.console)['status-productinfo.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.system.console['status-productinfo.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSystemConsoleStatusProductinfoJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.system.console)['status-productinfo.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.system.console)['status-productinfo.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.system.console)['status-productinfo.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSystemConsoleStatusProductinfoJsonKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.system.console)['status-productinfo.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.system.console['status-productinfo.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetSystemHealthKey(options?: Parameters<typeof client.system.health.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['system', '/system/health', keyArgs] as const
}

export function useGetSystemHealth<
  TError = Exclude<Awaited<ReturnType<typeof client.system.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.system.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.system.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSystemHealthKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.system.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.system.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetSystemHealth<
  TError = Exclude<Awaited<ReturnType<typeof client.system.health.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.system.health.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.system.health.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetSystemHealthKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.system.health.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.system.health.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetIntermediatePathAuthorizableIdKeystoreStoreP12Key(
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

export function useGetIntermediatePathAuthorizableIdKeystoreStoreP12<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['keystore']['store.p12']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['keystore']['store.p12']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client>>['keystore']['store.p12']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIntermediatePathAuthorizableIdKeystoreStoreP12Key(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['keystore']['store.p12']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client(params)(params2).keystore['store.p12'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetIntermediatePathAuthorizableIdKeystoreStoreP12<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client>>['keystore']['store.p12']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['keystore']['store.p12']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client>>['keystore']['store.p12']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetIntermediatePathAuthorizableIdKeystoreStoreP12Key(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['keystore']['store.p12']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client(params)(params2).keystore['store.p12'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPathIndexKey() {
  return ['{path}', '/{path}/', 'POST'] as const
}

export function usePostPathIndex<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client>['post']>>['error'], null>,
>(
  params: Parameters<typeof client>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<Awaited<ReturnType<ReturnType<typeof client>['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client>['post']>[0]
        options: Parameters<ReturnType<typeof client>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPathIndexKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<ReturnType<typeof client>['post']>>, { error: null }>['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client>['post']>[0]
        options: Parameters<ReturnType<typeof client>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client>['post']>[0]
            options: Parameters<ReturnType<typeof client>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetPathNameKey(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
) {
  return ['{path}', '/{path}/{name}', params, params2] as const
}

export function useGetPathName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPathNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetPathName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client>>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetPathNameKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client(params)(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostPathNameKey() {
  return ['{path}', '/{path}/{name}', 'POST'] as const
}

export function usePostPathName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client>>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client>>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostPathNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client>>['post']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client>>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client>>['post']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client(params)(params2).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeletePathNameKey() {
  return ['{path}', '/{path}/{name}', 'DELETE'] as const
}

export function useDeletePathName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client>[0],
  params2: Parameters<ReturnType<typeof client>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client>>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client>>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeletePathNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client>>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client>>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client>>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client>>['delete']>[0]
            options?: Parameters<ReturnType<ReturnType<typeof client>>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client(params)(params2).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
