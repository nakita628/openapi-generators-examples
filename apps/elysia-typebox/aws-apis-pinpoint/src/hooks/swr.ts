import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getGetV1AppsKey(options?: Parameters<typeof client.v1.apps.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps', keyArgs] as const
}

export function useGetV1Apps<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.apps.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.apps.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.apps.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.apps.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Apps<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.apps.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.apps.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.apps.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.apps.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1AppsKey() {
  return ['v1', '/v1/apps', 'POST'] as const
}

export function usePostV1Apps<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.apps.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.apps.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.apps.post>[0]
      options?: Parameters<typeof client.v1.apps.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AppsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.apps.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.apps.post>[0]
        options?: Parameters<typeof client.v1.apps.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.apps.post>[0]
            options?: Parameters<typeof client.v1.apps.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.apps.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AppsApplicationIdCampaignsKey(
  params: Parameters<typeof client.v1.apps>[0],
  options?: Parameters<ReturnType<typeof client.v1.apps>['campaigns']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps/{application-id}/campaigns', params, keyArgs] as const
}

export function useGetV1AppsApplicationIdCampaigns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['campaigns']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdCampaignsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).campaigns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppsApplicationIdCampaigns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['campaigns']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdCampaignsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).campaigns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1AppsApplicationIdCampaignsKey() {
  return ['v1', '/v1/apps/{application-id}/campaigns', 'POST'] as const
}

export function usePostV1AppsApplicationIdCampaigns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apps>['campaigns']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['campaigns']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AppsApplicationIdCampaignsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apps>['campaigns']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['campaigns']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.apps>['campaigns']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apps>['campaigns']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.apps(params).campaigns.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1TemplatesTemplateNameEmailKey(
  params: Parameters<typeof client.v1.templates>[0],
  options?: Parameters<ReturnType<typeof client.v1.templates>['email']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/templates/{template-name}/email', params, keyArgs] as const
}

export function useGetV1TemplatesTemplateNameEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['email']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.templates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.templates>['email']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.templates>['email']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TemplatesTemplateNameEmailKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.templates>['email']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.templates(params).email.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TemplatesTemplateNameEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['email']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.templates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.templates>['email']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.templates>['email']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TemplatesTemplateNameEmailKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.templates>['email']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.templates(params).email.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1TemplatesTemplateNameEmailKey() {
  return ['v1', '/v1/templates/{template-name}/email', 'PUT'] as const
}

export function usePutV1TemplatesTemplateNameEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['email']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.templates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.templates>['email']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.templates>['email']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.templates>['email']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1TemplatesTemplateNameEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.templates>['email']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.templates>['email']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.templates>['email']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.templates>['email']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.templates>['email']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.templates(params).email.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1TemplatesTemplateNameEmailKey() {
  return ['v1', '/v1/templates/{template-name}/email', 'POST'] as const
}

export function usePostV1TemplatesTemplateNameEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['email']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.templates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.templates>['email']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.templates>['email']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.templates>['email']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TemplatesTemplateNameEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.templates>['email']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.templates>['email']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.templates>['email']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.templates>['email']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.templates>['email']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.templates(params).email.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1TemplatesTemplateNameEmailKey() {
  return ['v1', '/v1/templates/{template-name}/email', 'DELETE'] as const
}

export function useDeleteV1TemplatesTemplateNameEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['email']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.templates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.templates>['email']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.templates>['email']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.templates>['email']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1TemplatesTemplateNameEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.templates>['email']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.templates>['email']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.templates>['email']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.templates>['email']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.templates>['email']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .templates(params)
          .email.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AppsApplicationIdJobsExportKey(
  params: Parameters<typeof client.v1.apps>[0],
  options?: Parameters<ReturnType<typeof client.v1.apps>['jobs']['export']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps/{application-id}/jobs/export', params, keyArgs] as const
}

export function useGetV1AppsApplicationIdJobsExport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['export']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['export']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['jobs']['export']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdJobsExportKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['export']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).jobs.export.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppsApplicationIdJobsExport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['export']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['export']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['jobs']['export']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdJobsExportKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['export']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).jobs.export.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1AppsApplicationIdJobsExportKey() {
  return ['v1', '/v1/apps/{application-id}/jobs/export', 'POST'] as const
}

export function usePostV1AppsApplicationIdJobsExport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['export']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['export']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apps>['jobs']['export']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['jobs']['export']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AppsApplicationIdJobsExportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['export']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apps>['jobs']['export']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['jobs']['export']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.apps>['jobs']['export']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apps>['jobs']['export']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.apps(params).jobs.export.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AppsApplicationIdJobsImportKey(
  params: Parameters<typeof client.v1.apps>[0],
  options?: Parameters<ReturnType<typeof client.v1.apps>['jobs']['import']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps/{application-id}/jobs/import', params, keyArgs] as const
}

export function useGetV1AppsApplicationIdJobsImport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['import']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['import']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['jobs']['import']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdJobsImportKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['import']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).jobs.import.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppsApplicationIdJobsImport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['import']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['import']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['jobs']['import']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdJobsImportKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['import']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).jobs.import.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1AppsApplicationIdJobsImportKey() {
  return ['v1', '/v1/apps/{application-id}/jobs/import', 'POST'] as const
}

export function usePostV1AppsApplicationIdJobsImport<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['import']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['import']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apps>['jobs']['import']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['jobs']['import']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AppsApplicationIdJobsImportKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['import']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apps>['jobs']['import']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['jobs']['import']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.apps>['jobs']['import']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apps>['jobs']['import']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.apps(params).jobs.import.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1TemplatesTemplateNameInappKey(
  params: Parameters<typeof client.v1.templates>[0],
  options?: Parameters<ReturnType<typeof client.v1.templates>['inapp']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/templates/{template-name}/inapp', params, keyArgs] as const
}

export function useGetV1TemplatesTemplateNameInapp<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['inapp']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.templates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.templates>['inapp']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.templates>['inapp']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TemplatesTemplateNameInappKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.templates>['inapp']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.templates(params).inapp.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TemplatesTemplateNameInapp<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['inapp']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.templates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.templates>['inapp']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.templates>['inapp']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TemplatesTemplateNameInappKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.templates>['inapp']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.templates(params).inapp.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1TemplatesTemplateNameInappKey() {
  return ['v1', '/v1/templates/{template-name}/inapp', 'PUT'] as const
}

export function usePutV1TemplatesTemplateNameInapp<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['inapp']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.templates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.templates>['inapp']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.templates>['inapp']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.templates>['inapp']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1TemplatesTemplateNameInappKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.templates>['inapp']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.templates>['inapp']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.templates>['inapp']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.templates>['inapp']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.templates>['inapp']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.templates(params).inapp.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1TemplatesTemplateNameInappKey() {
  return ['v1', '/v1/templates/{template-name}/inapp', 'POST'] as const
}

export function usePostV1TemplatesTemplateNameInapp<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['inapp']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.templates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.templates>['inapp']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.templates>['inapp']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.templates>['inapp']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TemplatesTemplateNameInappKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.templates>['inapp']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.templates>['inapp']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.templates>['inapp']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.templates>['inapp']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.templates>['inapp']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.templates(params).inapp.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1TemplatesTemplateNameInappKey() {
  return ['v1', '/v1/templates/{template-name}/inapp', 'DELETE'] as const
}

export function useDeleteV1TemplatesTemplateNameInapp<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['inapp']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.templates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.templates>['inapp']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.templates>['inapp']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.templates>['inapp']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1TemplatesTemplateNameInappKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.templates>['inapp']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.templates>['inapp']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.templates>['inapp']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.templates>['inapp']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.templates>['inapp']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .templates(params)
          .inapp.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AppsApplicationIdJourneysKey(
  params: Parameters<typeof client.v1.apps>[0],
  options?: Parameters<ReturnType<typeof client.v1.apps>['journeys']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps/{application-id}/journeys', params, keyArgs] as const
}

export function useGetV1AppsApplicationIdJourneys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['journeys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['journeys']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['journeys']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdJourneysKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['journeys']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).journeys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppsApplicationIdJourneys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['journeys']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['journeys']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['journeys']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdJourneysKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['journeys']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).journeys.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1AppsApplicationIdJourneysKey() {
  return ['v1', '/v1/apps/{application-id}/journeys', 'POST'] as const
}

export function usePostV1AppsApplicationIdJourneys<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['journeys']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['journeys']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apps>['journeys']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['journeys']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AppsApplicationIdJourneysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['journeys']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apps>['journeys']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['journeys']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.apps>['journeys']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apps>['journeys']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.apps(params).journeys.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1TemplatesTemplateNamePushKey(
  params: Parameters<typeof client.v1.templates>[0],
  options?: Parameters<ReturnType<typeof client.v1.templates>['push']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/templates/{template-name}/push', params, keyArgs] as const
}

export function useGetV1TemplatesTemplateNamePush<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['push']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.templates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.templates>['push']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.templates>['push']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TemplatesTemplateNamePushKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.templates>['push']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.templates(params).push.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TemplatesTemplateNamePush<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['push']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.templates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.templates>['push']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.templates>['push']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TemplatesTemplateNamePushKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.templates>['push']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.templates(params).push.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1TemplatesTemplateNamePushKey() {
  return ['v1', '/v1/templates/{template-name}/push', 'PUT'] as const
}

export function usePutV1TemplatesTemplateNamePush<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['push']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.templates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.templates>['push']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.templates>['push']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.templates>['push']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1TemplatesTemplateNamePushKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.templates>['push']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.templates>['push']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.templates>['push']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.templates>['push']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.templates>['push']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.templates(params).push.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1TemplatesTemplateNamePushKey() {
  return ['v1', '/v1/templates/{template-name}/push', 'POST'] as const
}

export function usePostV1TemplatesTemplateNamePush<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['push']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.templates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.templates>['push']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.templates>['push']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.templates>['push']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TemplatesTemplateNamePushKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.templates>['push']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.templates>['push']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.templates>['push']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.templates>['push']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.templates>['push']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.templates(params).push.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1TemplatesTemplateNamePushKey() {
  return ['v1', '/v1/templates/{template-name}/push', 'DELETE'] as const
}

export function useDeleteV1TemplatesTemplateNamePush<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['push']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.templates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.templates>['push']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.templates>['push']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.templates>['push']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1TemplatesTemplateNamePushKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.templates>['push']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.templates>['push']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.templates>['push']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.templates>['push']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.templates>['push']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.templates(params).push.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1RecommendersKey(
  options?: Parameters<typeof client.v1.recommenders.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/recommenders', keyArgs] as const
}

export function useGetV1Recommenders<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.recommenders.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.recommenders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.recommenders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1RecommendersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.recommenders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.recommenders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Recommenders<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.recommenders.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.recommenders.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.recommenders.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1RecommendersKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.recommenders.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.recommenders.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1RecommendersKey() {
  return ['v1', '/v1/recommenders', 'POST'] as const
}

export function usePostV1Recommenders<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.recommenders.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.recommenders.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.recommenders.post>[0]
      options?: Parameters<typeof client.v1.recommenders.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1RecommendersKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v1.recommenders.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.recommenders.post>[0]
        options?: Parameters<typeof client.v1.recommenders.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.recommenders.post>[0]
            options?: Parameters<typeof client.v1.recommenders.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.recommenders.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AppsApplicationIdSegmentsKey(
  params: Parameters<typeof client.v1.apps>[0],
  options?: Parameters<ReturnType<typeof client.v1.apps>['segments']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/apps/{application-id}/segments', params, keyArgs] as const
}

export function useGetV1AppsApplicationIdSegments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['segments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['segments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['segments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdSegmentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['segments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).segments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppsApplicationIdSegments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['segments']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['segments']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['segments']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdSegmentsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['segments']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).segments.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1AppsApplicationIdSegmentsKey() {
  return ['v1', '/v1/apps/{application-id}/segments', 'POST'] as const
}

export function usePostV1AppsApplicationIdSegments<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['segments']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['segments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apps>['segments']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['segments']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AppsApplicationIdSegmentsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['segments']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apps>['segments']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['segments']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.apps>['segments']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apps>['segments']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.apps(params).segments.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1TemplatesTemplateNameSmsKey(
  params: Parameters<typeof client.v1.templates>[0],
  options?: Parameters<ReturnType<typeof client.v1.templates>['sms']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/templates/{template-name}/sms', params, keyArgs] as const
}

export function useGetV1TemplatesTemplateNameSms<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['sms']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.templates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.templates>['sms']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.templates>['sms']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TemplatesTemplateNameSmsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.templates>['sms']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.templates(params).sms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TemplatesTemplateNameSms<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['sms']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.templates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.templates>['sms']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.templates>['sms']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TemplatesTemplateNameSmsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.templates>['sms']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.templates(params).sms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1TemplatesTemplateNameSmsKey() {
  return ['v1', '/v1/templates/{template-name}/sms', 'PUT'] as const
}

export function usePutV1TemplatesTemplateNameSms<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['sms']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.templates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.templates>['sms']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.templates>['sms']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.templates>['sms']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1TemplatesTemplateNameSmsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.templates>['sms']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.templates>['sms']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.templates>['sms']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.templates>['sms']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.templates>['sms']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.templates(params).sms.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1TemplatesTemplateNameSmsKey() {
  return ['v1', '/v1/templates/{template-name}/sms', 'POST'] as const
}

export function usePostV1TemplatesTemplateNameSms<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['sms']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.templates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.templates>['sms']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.templates>['sms']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.templates>['sms']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TemplatesTemplateNameSmsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.templates>['sms']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.templates>['sms']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.templates>['sms']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.templates>['sms']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.templates>['sms']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.templates(params).sms.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1TemplatesTemplateNameSmsKey() {
  return ['v1', '/v1/templates/{template-name}/sms', 'DELETE'] as const
}

export function useDeleteV1TemplatesTemplateNameSms<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['sms']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.templates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.templates>['sms']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.templates>['sms']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.templates>['sms']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1TemplatesTemplateNameSmsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.templates>['sms']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.templates>['sms']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.templates>['sms']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.templates>['sms']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.templates>['sms']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.templates(params).sms.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1TemplatesTemplateNameVoiceKey(
  params: Parameters<typeof client.v1.templates>[0],
  options?: Parameters<ReturnType<typeof client.v1.templates>['voice']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/templates/{template-name}/voice', params, keyArgs] as const
}

export function useGetV1TemplatesTemplateNameVoice<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['voice']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.templates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.templates>['voice']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.templates>['voice']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TemplatesTemplateNameVoiceKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.templates>['voice']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.templates(params).voice.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TemplatesTemplateNameVoice<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['voice']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.templates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.templates>['voice']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.templates>['voice']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TemplatesTemplateNameVoiceKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.templates>['voice']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.templates(params).voice.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1TemplatesTemplateNameVoiceKey() {
  return ['v1', '/v1/templates/{template-name}/voice', 'PUT'] as const
}

export function usePutV1TemplatesTemplateNameVoice<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['voice']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.templates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.templates>['voice']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.templates>['voice']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.templates>['voice']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1TemplatesTemplateNameVoiceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.templates>['voice']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.templates>['voice']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.templates>['voice']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.templates>['voice']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.templates>['voice']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.templates(params).voice.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1TemplatesTemplateNameVoiceKey() {
  return ['v1', '/v1/templates/{template-name}/voice', 'POST'] as const
}

export function usePostV1TemplatesTemplateNameVoice<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['voice']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.templates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.templates>['voice']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.templates>['voice']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.templates>['voice']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TemplatesTemplateNameVoiceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.templates>['voice']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.templates>['voice']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.templates>['voice']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.templates>['voice']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.templates>['voice']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.templates(params).voice.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1TemplatesTemplateNameVoiceKey() {
  return ['v1', '/v1/templates/{template-name}/voice', 'DELETE'] as const
}

export function useDeleteV1TemplatesTemplateNameVoice<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.templates>['voice']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.templates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.templates>['voice']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.templates>['voice']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.templates>['voice']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1TemplatesTemplateNameVoiceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.templates>['voice']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.templates>['voice']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.templates>['voice']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.templates>['voice']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.templates>['voice']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .templates(params)
          .voice.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AppsApplicationIdChannelsAdmKey(
  params: Parameters<typeof client.v1.apps>[0],
) {
  return ['v1', '/v1/apps/{application-id}/channels/adm', params] as const
}

export function useGetV1AppsApplicationIdChannelsAdm<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['adm']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['adm']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['adm']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdChannelsAdmKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['adm']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).channels.adm.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppsApplicationIdChannelsAdm<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['adm']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['adm']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['adm']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdChannelsAdmKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['adm']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).channels.adm.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1AppsApplicationIdChannelsAdmKey() {
  return ['v1', '/v1/apps/{application-id}/channels/adm', 'PUT'] as const
}

export function usePutV1AppsApplicationIdChannelsAdm<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['adm']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['adm']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apps>['channels']['adm']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['adm']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1AppsApplicationIdChannelsAdmKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['adm']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apps>['channels']['adm']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['adm']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.apps>['channels']['adm']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['adm']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.apps(params).channels.adm.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1AppsApplicationIdChannelsAdmKey() {
  return ['v1', '/v1/apps/{application-id}/channels/adm', 'DELETE'] as const
}

export function useDeleteV1AppsApplicationIdChannelsAdm<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['adm']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['adm']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.apps>['channels']['adm']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['adm']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1AppsApplicationIdChannelsAdmKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['adm']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.apps>['channels']['adm']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['adm']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.apps>['channels']['adm']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['adm']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .apps(params)
          .channels.adm.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AppsApplicationIdChannelsApnsKey(
  params: Parameters<typeof client.v1.apps>[0],
) {
  return ['v1', '/v1/apps/{application-id}/channels/apns', params] as const
}

export function useGetV1AppsApplicationIdChannelsApns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['apns']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdChannelsApnsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).channels.apns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppsApplicationIdChannelsApns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['apns']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdChannelsApnsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).channels.apns.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1AppsApplicationIdChannelsApnsKey() {
  return ['v1', '/v1/apps/{application-id}/channels/apns', 'PUT'] as const
}

export function usePutV1AppsApplicationIdChannelsApns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apps>['channels']['apns']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['apns']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1AppsApplicationIdChannelsApnsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apps>['channels']['apns']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['apns']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.apps>['channels']['apns']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['apns']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .apps(params)
          .channels.apns.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1AppsApplicationIdChannelsApnsKey() {
  return ['v1', '/v1/apps/{application-id}/channels/apns', 'DELETE'] as const
}

export function useDeleteV1AppsApplicationIdChannelsApns<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.apps>['channels']['apns']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['apns']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1AppsApplicationIdChannelsApnsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.apps>['channels']['apns']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['apns']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.apps>['channels']['apns']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['apns']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .apps(params)
          .channels.apns.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AppsApplicationIdChannelsApnsSandboxKey(
  params: Parameters<typeof client.v1.apps>[0],
) {
  return ['v1', '/v1/apps/{application-id}/channels/apns_sandbox', params] as const
}

export function useGetV1AppsApplicationIdChannelsApnsSandbox<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_sandbox']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_sandbox']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['apns_sandbox']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdChannelsApnsSandboxKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_sandbox']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .apps(params)
          .channels.apns_sandbox.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppsApplicationIdChannelsApnsSandbox<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_sandbox']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_sandbox']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['apns_sandbox']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdChannelsApnsSandboxKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_sandbox']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .apps(params)
          .channels.apns_sandbox.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1AppsApplicationIdChannelsApnsSandboxKey() {
  return ['v1', '/v1/apps/{application-id}/channels/apns_sandbox', 'PUT'] as const
}

export function usePutV1AppsApplicationIdChannelsApnsSandbox<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_sandbox']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_sandbox']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apps>['channels']['apns_sandbox']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.apps>['channels']['apns_sandbox']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1AppsApplicationIdChannelsApnsSandboxKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_sandbox']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apps>['channels']['apns_sandbox']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.apps>['channels']['apns_sandbox']['put']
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
            body: Parameters<
              ReturnType<typeof client.v1.apps>['channels']['apns_sandbox']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.apps>['channels']['apns_sandbox']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .apps(params)
          .channels.apns_sandbox.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1AppsApplicationIdChannelsApnsSandboxKey() {
  return ['v1', '/v1/apps/{application-id}/channels/apns_sandbox', 'DELETE'] as const
}

export function useDeleteV1AppsApplicationIdChannelsApnsSandbox<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_sandbox']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_sandbox']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v1.apps>['channels']['apns_sandbox']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.apps>['channels']['apns_sandbox']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1AppsApplicationIdChannelsApnsSandboxKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_sandbox']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v1.apps>['channels']['apns_sandbox']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.apps>['channels']['apns_sandbox']['delete']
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
              ReturnType<typeof client.v1.apps>['channels']['apns_sandbox']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.apps>['channels']['apns_sandbox']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .apps(params)
          .channels.apns_sandbox.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AppsApplicationIdChannelsApnsVoipKey(
  params: Parameters<typeof client.v1.apps>[0],
) {
  return ['v1', '/v1/apps/{application-id}/channels/apns_voip', params] as const
}

export function useGetV1AppsApplicationIdChannelsApnsVoip<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_voip']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_voip']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['apns_voip']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdChannelsApnsVoipKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_voip']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).channels.apns_voip.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppsApplicationIdChannelsApnsVoip<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_voip']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_voip']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['apns_voip']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdChannelsApnsVoipKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_voip']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).channels.apns_voip.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1AppsApplicationIdChannelsApnsVoipKey() {
  return ['v1', '/v1/apps/{application-id}/channels/apns_voip', 'PUT'] as const
}

export function usePutV1AppsApplicationIdChannelsApnsVoip<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_voip']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_voip']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apps>['channels']['apns_voip']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['apns_voip']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1AppsApplicationIdChannelsApnsVoipKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_voip']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apps>['channels']['apns_voip']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['apns_voip']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.apps>['channels']['apns_voip']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.apps>['channels']['apns_voip']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .apps(params)
          .channels.apns_voip.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1AppsApplicationIdChannelsApnsVoipKey() {
  return ['v1', '/v1/apps/{application-id}/channels/apns_voip', 'DELETE'] as const
}

export function useDeleteV1AppsApplicationIdChannelsApnsVoip<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_voip']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_voip']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.apps>['channels']['apns_voip']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.apps>['channels']['apns_voip']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1AppsApplicationIdChannelsApnsVoipKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_voip']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.apps>['channels']['apns_voip']['delete']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.apps>['channels']['apns_voip']['delete']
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
              ReturnType<typeof client.v1.apps>['channels']['apns_voip']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.apps>['channels']['apns_voip']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .apps(params)
          .channels.apns_voip.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AppsApplicationIdChannelsApnsVoipSandboxKey(
  params: Parameters<typeof client.v1.apps>[0],
) {
  return ['v1', '/v1/apps/{application-id}/channels/apns_voip_sandbox', params] as const
}

export function useGetV1AppsApplicationIdChannelsApnsVoipSandbox<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_voip_sandbox']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_voip_sandbox']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.apps>['channels']['apns_voip_sandbox']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdChannelsApnsVoipSandboxKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_voip_sandbox']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .apps(params)
          .channels.apns_voip_sandbox.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppsApplicationIdChannelsApnsVoipSandbox<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_voip_sandbox']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_voip_sandbox']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.v1.apps>['channels']['apns_voip_sandbox']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdChannelsApnsVoipSandboxKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_voip_sandbox']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .apps(params)
          .channels.apns_voip_sandbox.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1AppsApplicationIdChannelsApnsVoipSandboxKey() {
  return ['v1', '/v1/apps/{application-id}/channels/apns_voip_sandbox', 'PUT'] as const
}

export function usePutV1AppsApplicationIdChannelsApnsVoipSandbox<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_voip_sandbox']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_voip_sandbox']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.apps>['channels']['apns_voip_sandbox']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.apps>['channels']['apns_voip_sandbox']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1AppsApplicationIdChannelsApnsVoipSandboxKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_voip_sandbox']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v1.apps>['channels']['apns_voip_sandbox']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.apps>['channels']['apns_voip_sandbox']['put']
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
            body: Parameters<
              ReturnType<typeof client.v1.apps>['channels']['apns_voip_sandbox']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.apps>['channels']['apns_voip_sandbox']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .apps(params)
          .channels.apns_voip_sandbox.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1AppsApplicationIdChannelsApnsVoipSandboxKey() {
  return ['v1', '/v1/apps/{application-id}/channels/apns_voip_sandbox', 'DELETE'] as const
}

export function useDeleteV1AppsApplicationIdChannelsApnsVoipSandbox<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_voip_sandbox']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_voip_sandbox']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v1.apps>['channels']['apns_voip_sandbox']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.apps>['channels']['apns_voip_sandbox']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1AppsApplicationIdChannelsApnsVoipSandboxKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.apps>['channels']['apns_voip_sandbox']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<typeof client.v1.apps>['channels']['apns_voip_sandbox']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v1.apps>['channels']['apns_voip_sandbox']['delete']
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
              ReturnType<typeof client.v1.apps>['channels']['apns_voip_sandbox']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.apps>['channels']['apns_voip_sandbox']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .apps(params)
          .channels.apns_voip_sandbox.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AppsApplicationIdKey(params: Parameters<typeof client.v1.apps>[0]) {
  return ['v1', '/v1/apps/{application-id}', params] as const
}

export function useGetV1AppsApplicationId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.apps>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppsApplicationId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.apps>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1AppsApplicationIdKey() {
  return ['v1', '/v1/apps/{application-id}', 'DELETE'] as const
}

export function useDeleteV1AppsApplicationId<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.apps>['delete']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.apps>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1AppsApplicationIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.apps>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.apps>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apps>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.apps(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AppsApplicationIdChannelsBaiduKey(
  params: Parameters<typeof client.v1.apps>[0],
) {
  return ['v1', '/v1/apps/{application-id}/channels/baidu', params] as const
}

export function useGetV1AppsApplicationIdChannelsBaidu<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['baidu']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['baidu']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['baidu']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdChannelsBaiduKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['baidu']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).channels.baidu.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppsApplicationIdChannelsBaidu<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['baidu']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['baidu']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['baidu']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdChannelsBaiduKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['baidu']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).channels.baidu.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1AppsApplicationIdChannelsBaiduKey() {
  return ['v1', '/v1/apps/{application-id}/channels/baidu', 'PUT'] as const
}

export function usePutV1AppsApplicationIdChannelsBaidu<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['baidu']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['baidu']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apps>['channels']['baidu']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['baidu']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1AppsApplicationIdChannelsBaiduKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['baidu']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apps>['channels']['baidu']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['baidu']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.apps>['channels']['baidu']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['baidu']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .apps(params)
          .channels.baidu.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1AppsApplicationIdChannelsBaiduKey() {
  return ['v1', '/v1/apps/{application-id}/channels/baidu', 'DELETE'] as const
}

export function useDeleteV1AppsApplicationIdChannelsBaidu<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['baidu']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['baidu']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.apps>['channels']['baidu']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['baidu']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1AppsApplicationIdChannelsBaiduKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['baidu']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.apps>['channels']['baidu']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['baidu']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.apps>['channels']['baidu']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.apps>['channels']['baidu']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .apps(params)
          .channels.baidu.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AppsApplicationIdCampaignsCampaignIdKey(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['campaigns']>[0],
) {
  return ['v1', '/v1/apps/{application-id}/campaigns/{campaign-id}', params, params2] as const
}

export function useGetV1AppsApplicationIdCampaignsCampaignId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['campaigns']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdCampaignsCampaignIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).campaigns(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppsApplicationIdCampaignsCampaignId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['campaigns']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdCampaignsCampaignIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).campaigns(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1AppsApplicationIdCampaignsCampaignIdKey() {
  return ['v1', '/v1/apps/{application-id}/campaigns/{campaign-id}', 'PUT'] as const
}

export function usePutV1AppsApplicationIdCampaignsCampaignId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['campaigns']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1AppsApplicationIdCampaignsCampaignIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .apps(params)
          .campaigns(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1AppsApplicationIdCampaignsCampaignIdKey() {
  return ['v1', '/v1/apps/{application-id}/campaigns/{campaign-id}', 'DELETE'] as const
}

export function useDeleteV1AppsApplicationIdCampaignsCampaignId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['campaigns']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1AppsApplicationIdCampaignsCampaignIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['delete']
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
              ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .apps(params)
          .campaigns(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AppsApplicationIdChannelsEmailKey(
  params: Parameters<typeof client.v1.apps>[0],
) {
  return ['v1', '/v1/apps/{application-id}/channels/email', params] as const
}

export function useGetV1AppsApplicationIdChannelsEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['email']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['email']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['email']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdChannelsEmailKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['email']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).channels.email.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppsApplicationIdChannelsEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['email']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['email']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['email']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdChannelsEmailKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['email']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).channels.email.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1AppsApplicationIdChannelsEmailKey() {
  return ['v1', '/v1/apps/{application-id}/channels/email', 'PUT'] as const
}

export function usePutV1AppsApplicationIdChannelsEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['email']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['email']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apps>['channels']['email']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['email']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1AppsApplicationIdChannelsEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['email']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apps>['channels']['email']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['email']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.apps>['channels']['email']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['email']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .apps(params)
          .channels.email.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1AppsApplicationIdChannelsEmailKey() {
  return ['v1', '/v1/apps/{application-id}/channels/email', 'DELETE'] as const
}

export function useDeleteV1AppsApplicationIdChannelsEmail<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['email']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['email']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.apps>['channels']['email']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['email']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1AppsApplicationIdChannelsEmailKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['email']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.apps>['channels']['email']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['email']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.apps>['channels']['email']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.apps>['channels']['email']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .apps(params)
          .channels.email.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AppsApplicationIdEndpointsEndpointIdKey(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['endpoints']>[0],
) {
  return ['v1', '/v1/apps/{application-id}/endpoints/{endpoint-id}', params, params2] as const
}

export function useGetV1AppsApplicationIdEndpointsEndpointId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['endpoints']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdEndpointsEndpointIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).endpoints(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppsApplicationIdEndpointsEndpointId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['endpoints']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdEndpointsEndpointIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).endpoints(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1AppsApplicationIdEndpointsEndpointIdKey() {
  return ['v1', '/v1/apps/{application-id}/endpoints/{endpoint-id}', 'PUT'] as const
}

export function usePutV1AppsApplicationIdEndpointsEndpointId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['endpoints']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1AppsApplicationIdEndpointsEndpointIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .apps(params)
          .endpoints(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1AppsApplicationIdEndpointsEndpointIdKey() {
  return ['v1', '/v1/apps/{application-id}/endpoints/{endpoint-id}', 'DELETE'] as const
}

export function useDeleteV1AppsApplicationIdEndpointsEndpointId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['endpoints']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1AppsApplicationIdEndpointsEndpointIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['delete']>[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['delete']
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
              ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .apps(params)
          .endpoints(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AppsApplicationIdEventstreamKey(
  params: Parameters<typeof client.v1.apps>[0],
) {
  return ['v1', '/v1/apps/{application-id}/eventstream', params] as const
}

export function useGetV1AppsApplicationIdEventstream<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['eventstream']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['eventstream']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['eventstream']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdEventstreamKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['eventstream']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).eventstream.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppsApplicationIdEventstream<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['eventstream']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['eventstream']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['eventstream']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdEventstreamKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['eventstream']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).eventstream.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1AppsApplicationIdEventstreamKey() {
  return ['v1', '/v1/apps/{application-id}/eventstream', 'POST'] as const
}

export function usePostV1AppsApplicationIdEventstream<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['eventstream']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['eventstream']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apps>['eventstream']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['eventstream']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AppsApplicationIdEventstreamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['eventstream']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apps>['eventstream']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['eventstream']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.apps>['eventstream']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apps>['eventstream']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.apps(params).eventstream.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1AppsApplicationIdEventstreamKey() {
  return ['v1', '/v1/apps/{application-id}/eventstream', 'DELETE'] as const
}

export function useDeleteV1AppsApplicationIdEventstream<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['eventstream']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['eventstream']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.apps>['eventstream']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['eventstream']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1AppsApplicationIdEventstreamKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['eventstream']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.apps>['eventstream']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['eventstream']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.apps>['eventstream']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apps>['eventstream']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .apps(params)
          .eventstream.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AppsApplicationIdChannelsGcmKey(
  params: Parameters<typeof client.v1.apps>[0],
) {
  return ['v1', '/v1/apps/{application-id}/channels/gcm', params] as const
}

export function useGetV1AppsApplicationIdChannelsGcm<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['gcm']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['gcm']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['gcm']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdChannelsGcmKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['gcm']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).channels.gcm.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppsApplicationIdChannelsGcm<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['gcm']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['gcm']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['gcm']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdChannelsGcmKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['gcm']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).channels.gcm.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1AppsApplicationIdChannelsGcmKey() {
  return ['v1', '/v1/apps/{application-id}/channels/gcm', 'PUT'] as const
}

export function usePutV1AppsApplicationIdChannelsGcm<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['gcm']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['gcm']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apps>['channels']['gcm']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['gcm']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1AppsApplicationIdChannelsGcmKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['gcm']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apps>['channels']['gcm']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['gcm']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.apps>['channels']['gcm']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['gcm']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.apps(params).channels.gcm.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1AppsApplicationIdChannelsGcmKey() {
  return ['v1', '/v1/apps/{application-id}/channels/gcm', 'DELETE'] as const
}

export function useDeleteV1AppsApplicationIdChannelsGcm<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['gcm']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['gcm']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.apps>['channels']['gcm']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['gcm']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1AppsApplicationIdChannelsGcmKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['gcm']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.apps>['channels']['gcm']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['gcm']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.apps>['channels']['gcm']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['gcm']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .apps(params)
          .channels.gcm.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AppsApplicationIdJourneysJourneyIdKey(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['journeys']>[0],
) {
  return ['v1', '/v1/apps/{application-id}/journeys/{journey-id}', params, params2] as const
}

export function useGetV1AppsApplicationIdJourneysJourneyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['journeys']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdJourneysJourneyIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).journeys(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppsApplicationIdJourneysJourneyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['journeys']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdJourneysJourneyIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).journeys(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1AppsApplicationIdJourneysJourneyIdKey() {
  return ['v1', '/v1/apps/{application-id}/journeys/{journey-id}', 'PUT'] as const
}

export function usePutV1AppsApplicationIdJourneysJourneyId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['journeys']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1AppsApplicationIdJourneysJourneyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .apps(params)
          .journeys(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1AppsApplicationIdJourneysJourneyIdKey() {
  return ['v1', '/v1/apps/{application-id}/journeys/{journey-id}', 'DELETE'] as const
}

export function useDeleteV1AppsApplicationIdJourneysJourneyId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['journeys']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1AppsApplicationIdJourneysJourneyIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['delete']>[1]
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
              ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .apps(params)
          .journeys(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1RecommendersRecommenderIdKey(
  params: Parameters<typeof client.v1.recommenders>[0],
) {
  return ['v1', '/v1/recommenders/{recommender-id}', params] as const
}

export function useGetV1RecommendersRecommenderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.recommenders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.recommenders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.recommenders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.recommenders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1RecommendersRecommenderIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.recommenders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.recommenders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1RecommendersRecommenderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.recommenders>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.recommenders>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.recommenders>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.recommenders>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1RecommendersRecommenderIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.recommenders>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.recommenders(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1RecommendersRecommenderIdKey() {
  return ['v1', '/v1/recommenders/{recommender-id}', 'PUT'] as const
}

export function usePutV1RecommendersRecommenderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.recommenders>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.recommenders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.recommenders>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.recommenders>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.recommenders>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1RecommendersRecommenderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.recommenders>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.recommenders>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.recommenders>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.recommenders>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.recommenders>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.recommenders(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1RecommendersRecommenderIdKey() {
  return ['v1', '/v1/recommenders/{recommender-id}', 'DELETE'] as const
}

export function useDeleteV1RecommendersRecommenderId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.recommenders>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.recommenders>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.recommenders>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.recommenders>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.recommenders>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1RecommendersRecommenderIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.recommenders>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.recommenders>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.recommenders>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.recommenders>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.recommenders>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.recommenders(params).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AppsApplicationIdSegmentsSegmentIdKey(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['segments']>[0],
) {
  return ['v1', '/v1/apps/{application-id}/segments/{segment-id}', params, params2] as const
}

export function useGetV1AppsApplicationIdSegmentsSegmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['segments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdSegmentsSegmentIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).segments(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppsApplicationIdSegmentsSegmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['segments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdSegmentsSegmentIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).segments(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1AppsApplicationIdSegmentsSegmentIdKey() {
  return ['v1', '/v1/apps/{application-id}/segments/{segment-id}', 'PUT'] as const
}

export function usePutV1AppsApplicationIdSegmentsSegmentId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['segments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1AppsApplicationIdSegmentsSegmentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.apps>['segments']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .apps(params)
          .segments(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1AppsApplicationIdSegmentsSegmentIdKey() {
  return ['v1', '/v1/apps/{application-id}/segments/{segment-id}', 'DELETE'] as const
}

export function useDeleteV1AppsApplicationIdSegmentsSegmentId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['segments']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1AppsApplicationIdSegmentsSegmentIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['delete']>[1]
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
              ReturnType<ReturnType<typeof client.v1.apps>['segments']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.apps>['segments']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .apps(params)
          .segments(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AppsApplicationIdChannelsSmsKey(
  params: Parameters<typeof client.v1.apps>[0],
) {
  return ['v1', '/v1/apps/{application-id}/channels/sms', params] as const
}

export function useGetV1AppsApplicationIdChannelsSms<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['sms']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['sms']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['sms']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdChannelsSmsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['sms']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).channels.sms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppsApplicationIdChannelsSms<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['sms']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['sms']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['sms']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdChannelsSmsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['sms']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).channels.sms.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1AppsApplicationIdChannelsSmsKey() {
  return ['v1', '/v1/apps/{application-id}/channels/sms', 'PUT'] as const
}

export function usePutV1AppsApplicationIdChannelsSms<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['sms']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['sms']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apps>['channels']['sms']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['sms']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1AppsApplicationIdChannelsSmsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['sms']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apps>['channels']['sms']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['sms']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.apps>['channels']['sms']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['sms']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.apps(params).channels.sms.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1AppsApplicationIdChannelsSmsKey() {
  return ['v1', '/v1/apps/{application-id}/channels/sms', 'DELETE'] as const
}

export function useDeleteV1AppsApplicationIdChannelsSms<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['sms']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['sms']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.apps>['channels']['sms']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['sms']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1AppsApplicationIdChannelsSmsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['sms']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.apps>['channels']['sms']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['sms']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.apps>['channels']['sms']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['sms']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .apps(params)
          .channels.sms.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AppsApplicationIdUsersUserIdKey(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['users']>[0],
) {
  return ['v1', '/v1/apps/{application-id}/users/{user-id}', params, params2] as const
}

export function useGetV1AppsApplicationIdUsersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['users']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['users']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['users']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdUsersUserIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['users']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).users(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppsApplicationIdUsersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['users']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['users']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['users']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['users']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdUsersUserIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['users']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).users(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV1AppsApplicationIdUsersUserIdKey() {
  return ['v1', '/v1/apps/{application-id}/users/{user-id}', 'DELETE'] as const
}

export function useDeleteV1AppsApplicationIdUsersUserId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['users']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['users']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['users']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['users']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['users']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1AppsApplicationIdUsersUserIdKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['users']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['users']>['delete']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['users']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['users']>['delete']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.apps>['users']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .apps(params)
          .users(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AppsApplicationIdChannelsVoiceKey(
  params: Parameters<typeof client.v1.apps>[0],
) {
  return ['v1', '/v1/apps/{application-id}/channels/voice', params] as const
}

export function useGetV1AppsApplicationIdChannelsVoice<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['voice']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['voice']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['voice']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdChannelsVoiceKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['voice']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).channels.voice.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppsApplicationIdChannelsVoice<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['voice']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['voice']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['voice']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdChannelsVoiceKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['voice']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).channels.voice.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1AppsApplicationIdChannelsVoiceKey() {
  return ['v1', '/v1/apps/{application-id}/channels/voice', 'PUT'] as const
}

export function usePutV1AppsApplicationIdChannelsVoice<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['voice']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['voice']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apps>['channels']['voice']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['voice']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1AppsApplicationIdChannelsVoiceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['voice']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apps>['channels']['voice']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['voice']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.apps>['channels']['voice']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['voice']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .apps(params)
          .channels.voice.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV1AppsApplicationIdChannelsVoiceKey() {
  return ['v1', '/v1/apps/{application-id}/channels/voice', 'DELETE'] as const
}

export function useDeleteV1AppsApplicationIdChannelsVoice<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['voice']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['voice']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.apps>['channels']['voice']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['voice']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV1AppsApplicationIdChannelsVoiceKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['voice']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v1.apps>['channels']['voice']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['voice']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v1.apps>['channels']['voice']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.v1.apps>['channels']['voice']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .apps(params)
          .channels.voice.delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AppsApplicationIdKpisDaterangeKpiNameKey(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['kpis']['daterange']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.apps>['kpis']['daterange']>['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/apps/{application-id}/kpis/daterange/{kpi-name}',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV1AppsApplicationIdKpisDaterangeKpiName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['kpis']['daterange']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['kpis']['daterange']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['kpis']['daterange']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.apps>['kpis']['daterange']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdKpisDaterangeKpiNameKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['kpis']['daterange']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .apps(params)
          .kpis.daterange(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppsApplicationIdKpisDaterangeKpiName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['kpis']['daterange']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['kpis']['daterange']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['kpis']['daterange']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.apps>['kpis']['daterange']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdKpisDaterangeKpiNameKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['kpis']['daterange']>['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .apps(params)
          .kpis.daterange(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AppsApplicationIdSettingsKey(params: Parameters<typeof client.v1.apps>[0]) {
  return ['v1', '/v1/apps/{application-id}/settings', params] as const
}

export function useGetV1AppsApplicationIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppsApplicationIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['settings']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['settings']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdSettingsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['settings']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).settings.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV1AppsApplicationIdSettingsKey() {
  return ['v1', '/v1/apps/{application-id}/settings', 'PUT'] as const
}

export function usePutV1AppsApplicationIdSettings<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['settings']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['settings']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apps>['settings']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['settings']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1AppsApplicationIdSettingsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['settings']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apps>['settings']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['settings']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.apps>['settings']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apps>['settings']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.apps(params).settings.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1AppsApplicationIdCampaignsCampaignIdActivitiesKey(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['campaigns']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['activities']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/apps/{application-id}/campaigns/{campaign-id}/activities',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV1AppsApplicationIdCampaignsCampaignIdActivities<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['activities']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['campaigns']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['activities']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['activities']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdCampaignsCampaignIdActivitiesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['activities']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .apps(params)
          .campaigns(params2)
          .activities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppsApplicationIdCampaignsCampaignIdActivities<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['activities']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['campaigns']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['activities']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['activities']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdCampaignsCampaignIdActivitiesKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['activities']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .apps(params)
          .campaigns(params2)
          .activities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AppsApplicationIdCampaignsCampaignIdKpisDaterangeKpiNameKey(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['campaigns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['kpis']['daterange']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['kpis']['daterange']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/apps/{application-id}/campaigns/{campaign-id}/kpis/daterange/{kpi-name}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetV1AppsApplicationIdCampaignsCampaignIdKpisDaterangeKpiName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['kpis']['daterange']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['campaigns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['kpis']['daterange']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['kpis']['daterange']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['kpis']['daterange']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdCampaignsCampaignIdKpisDaterangeKpiNameKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['kpis']['daterange']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .apps(params)
          .campaigns(params2)
          .kpis.daterange(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppsApplicationIdCampaignsCampaignIdKpisDaterangeKpiName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['kpis']['daterange']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['campaigns']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['kpis']['daterange']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['kpis']['daterange']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['kpis']['daterange']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdCampaignsCampaignIdKpisDaterangeKpiNameKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['kpis']['daterange']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .apps(params)
          .campaigns(params2)
          .kpis.daterange(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AppsApplicationIdCampaignsCampaignIdVersionsVersionKey(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['campaigns']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['versions']>[0],
) {
  return [
    'v1',
    '/v1/apps/{application-id}/campaigns/{campaign-id}/versions/{version}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetV1AppsApplicationIdCampaignsCampaignIdVersionsVersion<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['versions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['campaigns']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['versions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['versions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['versions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdCampaignsCampaignIdVersionsVersionKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['versions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .apps(params)
          .campaigns(params2)
          .versions(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppsApplicationIdCampaignsCampaignIdVersionsVersion<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['versions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['campaigns']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['versions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['versions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['versions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdCampaignsCampaignIdVersionsVersionKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['versions']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .apps(params)
          .campaigns(params2)
          .versions(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AppsApplicationIdCampaignsCampaignIdVersionsKey(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['campaigns']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['versions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/apps/{application-id}/campaigns/{campaign-id}/versions',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV1AppsApplicationIdCampaignsCampaignIdVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['campaigns']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['versions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['versions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdCampaignsCampaignIdVersionsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['versions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .apps(params)
          .campaigns(params2)
          .versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppsApplicationIdCampaignsCampaignIdVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['campaigns']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['versions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['versions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdCampaignsCampaignIdVersionsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['campaigns']>['versions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .apps(params)
          .campaigns(params2)
          .versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AppsApplicationIdChannelsKey(params: Parameters<typeof client.v1.apps>[0]) {
  return ['v1', '/v1/apps/{application-id}/channels', params] as const
}

export function useGetV1AppsApplicationIdChannels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdChannelsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).channels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppsApplicationIdChannels<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.apps>['channels']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdChannelsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['channels']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).channels.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AppsApplicationIdJobsExportJobIdKey(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['jobs']['export']>[0],
) {
  return ['v1', '/v1/apps/{application-id}/jobs/export/{job-id}', params, params2] as const
}

export function useGetV1AppsApplicationIdJobsExportJobId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['export']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['jobs']['export']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['export']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['export']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdJobsExportJobIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['export']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).jobs.export(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppsApplicationIdJobsExportJobId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['export']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['jobs']['export']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['export']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['export']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdJobsExportJobIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['export']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).jobs.export(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AppsApplicationIdJobsImportJobIdKey(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['jobs']['import']>[0],
) {
  return ['v1', '/v1/apps/{application-id}/jobs/import/{job-id}', params, params2] as const
}

export function useGetV1AppsApplicationIdJobsImportJobId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['import']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['jobs']['import']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['import']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['import']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdJobsImportJobIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['import']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).jobs.import(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppsApplicationIdJobsImportJobId<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['import']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['jobs']['import']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['import']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['import']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdJobsImportJobIdKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['jobs']['import']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.apps(params).jobs.import(params2).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AppsApplicationIdEndpointsEndpointIdInappmessagesKey(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['endpoints']>[0],
) {
  return [
    'v1',
    '/v1/apps/{application-id}/endpoints/{endpoint-id}/inappmessages',
    params,
    params2,
  ] as const
}

export function useGetV1AppsApplicationIdEndpointsEndpointIdInappmessages<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['inappmessages']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['endpoints']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['inappmessages']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['inappmessages']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdEndpointsEndpointIdInappmessagesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['inappmessages']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .apps(params)
          .endpoints(params2)
          .inappmessages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppsApplicationIdEndpointsEndpointIdInappmessages<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['inappmessages']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['endpoints']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['inappmessages']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['inappmessages']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdEndpointsEndpointIdInappmessagesKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.apps>['endpoints']>['inappmessages']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .apps(params)
          .endpoints(params2)
          .inappmessages.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AppsApplicationIdJourneysJourneyIdKpisDaterangeKpiNameKey(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['journeys']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['kpis']['daterange']
  >[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['kpis']['daterange']
    >['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/apps/{application-id}/journeys/{journey-id}/kpis/daterange/{kpi-name}',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetV1AppsApplicationIdJourneysJourneyIdKpisDaterangeKpiName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['kpis']['daterange']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['journeys']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['kpis']['daterange']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['kpis']['daterange']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['kpis']['daterange']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdJourneysJourneyIdKpisDaterangeKpiNameKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['kpis']['daterange']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .apps(params)
          .journeys(params2)
          .kpis.daterange(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppsApplicationIdJourneysJourneyIdKpisDaterangeKpiName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['kpis']['daterange']
        >['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['journeys']>[0],
  params3: Parameters<
    ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['kpis']['daterange']
  >[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['kpis']['daterange']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['kpis']['daterange']
      >['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdJourneysJourneyIdKpisDaterangeKpiNameKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['kpis']['daterange']
            >['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .apps(params)
          .journeys(params2)
          .kpis.daterange(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AppsApplicationIdJourneysJourneyIdActivitiesJourneyActivityIdExecutionMetricsKey(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['journeys']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['activities']>[0],
  options?: Parameters<
    ReturnType<
      ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['activities']
    >['execution-metrics']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/apps/{application-id}/journeys/{journey-id}/activities/{journey-activity-id}/execution-metrics',
    params,
    params2,
    params3,
    keyArgs,
  ] as const
}

export function useGetV1AppsApplicationIdJourneysJourneyIdActivitiesJourneyActivityIdExecutionMetrics<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['activities']
        >['execution-metrics']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['journeys']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['activities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['activities']
            >['execution-metrics']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['activities']
      >['execution-metrics']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdJourneysJourneyIdActivitiesJourneyActivityIdExecutionMetricsKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['activities']
            >['execution-metrics']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .apps(params)
          .journeys(params2)
          .activities(params3)
          ['execution-metrics'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppsApplicationIdJourneysJourneyIdActivitiesJourneyActivityIdExecutionMetrics<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['activities']
        >['execution-metrics']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['journeys']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['activities']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['activities']
            >['execution-metrics']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['activities']
      >['execution-metrics']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdJourneysJourneyIdActivitiesJourneyActivityIdExecutionMetricsKey(
            params,
            params2,
            params3,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['activities']
            >['execution-metrics']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .apps(params)
          .journeys(params2)
          .activities(params3)
          ['execution-metrics'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AppsApplicationIdJourneysJourneyIdExecutionMetricsKey(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['journeys']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['execution-metrics']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/apps/{application-id}/journeys/{journey-id}/execution-metrics',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV1AppsApplicationIdJourneysJourneyIdExecutionMetrics<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['execution-metrics']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['journeys']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['execution-metrics']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['execution-metrics']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdJourneysJourneyIdExecutionMetricsKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['execution-metrics']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .apps(params)
          .journeys(params2)
          ['execution-metrics'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppsApplicationIdJourneysJourneyIdExecutionMetrics<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['execution-metrics']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['journeys']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['execution-metrics']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['execution-metrics']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdJourneysJourneyIdExecutionMetricsKey(
            params,
            params2,
            clientOptions,
          )
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['execution-metrics']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .apps(params)
          .journeys(params2)
          ['execution-metrics'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AppsApplicationIdSegmentsSegmentIdJobsExportKey(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['segments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.apps>['segments']>['jobs']['export']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/apps/{application-id}/segments/{segment-id}/jobs/export',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV1AppsApplicationIdSegmentsSegmentIdJobsExport<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['jobs']['export']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['segments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.apps>['segments']>['jobs']['export']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.apps>['segments']>['jobs']['export']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdSegmentsSegmentIdJobsExportKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.apps>['segments']>['jobs']['export']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .apps(params)
          .segments(params2)
          .jobs.export.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppsApplicationIdSegmentsSegmentIdJobsExport<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['jobs']['export']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['segments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.apps>['segments']>['jobs']['export']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.apps>['segments']>['jobs']['export']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdSegmentsSegmentIdJobsExportKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.apps>['segments']>['jobs']['export']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .apps(params)
          .segments(params2)
          .jobs.export.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AppsApplicationIdSegmentsSegmentIdJobsImportKey(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['segments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.apps>['segments']>['jobs']['import']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/apps/{application-id}/segments/{segment-id}/jobs/import',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV1AppsApplicationIdSegmentsSegmentIdJobsImport<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['jobs']['import']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['segments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.apps>['segments']>['jobs']['import']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.apps>['segments']>['jobs']['import']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdSegmentsSegmentIdJobsImportKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.apps>['segments']>['jobs']['import']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .apps(params)
          .segments(params2)
          .jobs.import.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppsApplicationIdSegmentsSegmentIdJobsImport<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['jobs']['import']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['segments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.apps>['segments']>['jobs']['import']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.apps>['segments']>['jobs']['import']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdSegmentsSegmentIdJobsImportKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v1.apps>['segments']>['jobs']['import']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .apps(params)
          .segments(params2)
          .jobs.import.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AppsApplicationIdSegmentsSegmentIdVersionsVersionKey(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['segments']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['versions']>[0],
) {
  return [
    'v1',
    '/v1/apps/{application-id}/segments/{segment-id}/versions/{version}',
    params,
    params2,
    params3,
  ] as const
}

export function useGetV1AppsApplicationIdSegmentsSegmentIdVersionsVersion<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['versions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['segments']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['versions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['versions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['versions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdSegmentsSegmentIdVersionsVersionKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['versions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .apps(params)
          .segments(params2)
          .versions(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppsApplicationIdSegmentsSegmentIdVersionsVersion<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['versions']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['segments']>[0],
  params3: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['versions']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['versions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['versions']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdSegmentsSegmentIdVersionsVersionKey(params, params2, params3)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['versions']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .apps(params)
          .segments(params2)
          .versions(params3)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1AppsApplicationIdSegmentsSegmentIdVersionsKey(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['segments']>[0],
  options?: Parameters<
    ReturnType<ReturnType<typeof client.v1.apps>['segments']>['versions']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/apps/{application-id}/segments/{segment-id}/versions',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV1AppsApplicationIdSegmentsSegmentIdVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['segments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['versions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.apps>['segments']>['versions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdSegmentsSegmentIdVersionsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['versions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .apps(params)
          .segments(params2)
          .versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1AppsApplicationIdSegmentsSegmentIdVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['segments']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['versions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<typeof client.v1.apps>['segments']>['versions']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1AppsApplicationIdSegmentsSegmentIdVersionsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['segments']>['versions']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .apps(params)
          .segments(params2)
          .versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1TagsResourceArnKey(params: Parameters<typeof client.v1.tags>[0]) {
  return ['v1', '/v1/tags/{resource-arn}', params] as const
}

export function useGetV1TagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TagsResourceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.tags>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v1.tags>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TagsResourceArnKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tags>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.tags(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1TagsResourceArnKey() {
  return ['v1', '/v1/tags/{resource-arn}', 'POST'] as const
}

export function usePostV1TagsResourceArn<
  TError = Exclude<Awaited<ReturnType<ReturnType<typeof client.v1.tags>['post']>>['error'], null>,
>(
  params: Parameters<typeof client.v1.tags>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tags>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.tags>['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1TagsResourceArnKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.tags>['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.tags>['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.tags>['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.tags>['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.tags>['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.tags(params).post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV1TemplatesTemplateNameTemplateTypeVersionsKey(
  params: Parameters<typeof client.v1.templates>[0],
  params2: Parameters<ReturnType<typeof client.v1.templates>>[0],
  options?: Parameters<ReturnType<ReturnType<typeof client.v1.templates>>['versions']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v1',
    '/v1/templates/{template-name}/{template-type}/versions',
    params,
    params2,
    keyArgs,
  ] as const
}

export function useGetV1TemplatesTemplateNameTemplateTypeVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.templates>>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.templates>[0],
  params2: Parameters<ReturnType<typeof client.v1.templates>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.templates>>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.templates>>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TemplatesTemplateNameTemplateTypeVersionsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.templates>>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .templates(params)(params2)
          .versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1TemplatesTemplateNameTemplateTypeVersions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.templates>>['versions']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.templates>[0],
  params2: Parameters<ReturnType<typeof client.v1.templates>>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.templates>>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<ReturnType<typeof client.v1.templates>>['versions']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TemplatesTemplateNameTemplateTypeVersionsKey(params, params2, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.templates>>['versions']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1
          .templates(params)(params2)
          .versions.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV1TemplatesKey(options?: Parameters<typeof client.v1.templates.get>[0]) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v1', '/v1/templates', keyArgs] as const
}

export function useGetV1Templates<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.templates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.templates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.templates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TemplatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v1.templates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1Templates<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.templates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v1.templates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v1.templates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1TemplatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v1.templates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1.templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1PhoneNumberValidateKey() {
  return ['v1', '/v1/phone/number/validate', 'POST'] as const
}

export function usePostV1PhoneNumberValidate<
  TError = Exclude<Awaited<ReturnType<typeof client.v1.phone.number.validate.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v1.phone.number.validate.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v1.phone.number.validate.post>[0]
      options?: Parameters<typeof client.v1.phone.number.validate.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1PhoneNumberValidateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v1.phone.number.validate.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v1.phone.number.validate.post>[0]
        options?: Parameters<typeof client.v1.phone.number.validate.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v1.phone.number.validate.post>[0]
            options?: Parameters<typeof client.v1.phone.number.validate.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.phone.number.validate.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1AppsApplicationIdEventsKey() {
  return ['v1', '/v1/apps/{application-id}/events', 'POST'] as const
}

export function usePostV1AppsApplicationIdEvents<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['events']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['events']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apps>['events']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['events']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AppsApplicationIdEventsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['events']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apps>['events']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['events']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.apps>['events']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apps>['events']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.apps(params).events.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1AppsApplicationIdAttributesAttributeTypeKey() {
  return ['v1', '/v1/apps/{application-id}/attributes/{attribute-type}', 'PUT'] as const
}

export function usePutV1AppsApplicationIdAttributesAttributeType<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['attributes']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['attributes']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['attributes']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['attributes']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['attributes']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1AppsApplicationIdAttributesAttributeTypeKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['attributes']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['attributes']>['put']>[0]
        options?: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['attributes']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<ReturnType<typeof client.v1.apps>['attributes']>['put']>[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.apps>['attributes']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .apps(params)
          .attributes(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1AppsApplicationIdMessagesKey() {
  return ['v1', '/v1/apps/{application-id}/messages', 'POST'] as const
}

export function usePostV1AppsApplicationIdMessages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['messages']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['messages']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apps>['messages']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['messages']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AppsApplicationIdMessagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['messages']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apps>['messages']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['messages']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.apps>['messages']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apps>['messages']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.apps(params).messages.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1AppsApplicationIdOtpKey() {
  return ['v1', '/v1/apps/{application-id}/otp', 'POST'] as const
}

export function usePostV1AppsApplicationIdOtp<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['otp']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['otp']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apps>['otp']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['otp']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AppsApplicationIdOtpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['otp']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apps>['otp']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['otp']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.apps>['otp']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apps>['otp']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.apps(params).otp.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1AppsApplicationIdUsersMessagesKey() {
  return ['v1', '/v1/apps/{application-id}/users-messages', 'POST'] as const
}

export function usePostV1AppsApplicationIdUsersMessages<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['users-messages']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['users-messages']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apps>['users-messages']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['users-messages']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AppsApplicationIdUsersMessagesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['users-messages']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apps>['users-messages']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['users-messages']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.apps>['users-messages']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apps>['users-messages']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .apps(params)
          ['users-messages'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1AppsApplicationIdEndpointsKey() {
  return ['v1', '/v1/apps/{application-id}/endpoints', 'PUT'] as const
}

export function usePutV1AppsApplicationIdEndpoints<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['endpoints']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['endpoints']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apps>['endpoints']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['endpoints']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1AppsApplicationIdEndpointsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['endpoints']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apps>['endpoints']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['endpoints']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.apps>['endpoints']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apps>['endpoints']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.apps(params).endpoints.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1AppsApplicationIdJourneysJourneyIdStateKey() {
  return ['v1', '/v1/apps/{application-id}/journeys/{journey-id}/state', 'PUT'] as const
}

export function usePutV1AppsApplicationIdJourneysJourneyIdState<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['state']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  params2: Parameters<ReturnType<typeof client.v1.apps>['journeys']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['state']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['state']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['state']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1AppsApplicationIdJourneysJourneyIdStateKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['state']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['state']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['state']['put']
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
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['state']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.apps>['journeys']>['state']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .apps(params)
          .journeys(params2)
          .state.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1TemplatesTemplateNameTemplateTypeActiveVersionKey() {
  return ['v1', '/v1/templates/{template-name}/{template-type}/active-version', 'PUT'] as const
}

export function usePutV1TemplatesTemplateNameTemplateTypeActiveVersion<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v1.templates>>['active-version']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.templates>[0],
  params2: Parameters<ReturnType<typeof client.v1.templates>>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.templates>>['active-version']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.templates>>['active-version']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.templates>>['active-version']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1TemplatesTemplateNameTemplateTypeActiveVersionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v1.templates>>['active-version']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v1.templates>>['active-version']['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v1.templates>>['active-version']['put']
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
            body: Parameters<
              ReturnType<ReturnType<typeof client.v1.templates>>['active-version']['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v1.templates>>['active-version']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .templates(params)(params2)
          ['active-version'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV1AppsApplicationIdVerifyOtpKey() {
  return ['v1', '/v1/apps/{application-id}/verify-otp', 'POST'] as const
}

export function usePostV1AppsApplicationIdVerifyOtp<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v1.apps>['verify-otp']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.apps>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['verify-otp']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apps>['verify-otp']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['verify-otp']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1AppsApplicationIdVerifyOtpKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v1.apps>['verify-otp']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.apps>['verify-otp']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v1.apps>['verify-otp']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v1.apps>['verify-otp']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v1.apps>['verify-otp']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1
          .apps(params)
          ['verify-otp'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
