import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getAppstoreKey() {
  return ['appstore'] as const
}

export function getV1Key() {
  return ['v1'] as const
}

export function getPostAppstoreV1ApplicationChargesJsonKey() {
  return ['appstore', '/appstore/v1/application_charges.json', 'POST'] as const
}

export function usePostAppstoreV1ApplicationChargesJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.appstore.v1)['application_charges.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.appstore.v1)['application_charges.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.appstore.v1)['application_charges.json']['post']>[0]
      options?: Parameters<(typeof client.appstore.v1)['application_charges.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppstoreV1ApplicationChargesJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.appstore.v1)['application_charges.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.appstore.v1)['application_charges.json']['post']>[0]
        options?: Parameters<(typeof client.appstore.v1)['application_charges.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.appstore.v1)['application_charges.json']['post']>[0]
            options?: Parameters<(typeof client.appstore.v1)['application_charges.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.appstore.v1['application_charges.json'].post(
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

export function getDeleteAppstoreV1InstallationJsonKey() {
  return ['appstore', '/appstore/v1/installation.json', 'DELETE'] as const
}

export function useDeleteAppstoreV1InstallationJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.appstore.v1)['installation.json']['delete']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.appstore.v1)['installation.json']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.appstore.v1)['installation.json']['delete']>[0]
      options?: Parameters<(typeof client.appstore.v1)['installation.json']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteAppstoreV1InstallationJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.appstore.v1)['installation.json']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.appstore.v1)['installation.json']['delete']>[0]
        options?: Parameters<(typeof client.appstore.v1)['installation.json']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.appstore.v1)['installation.json']['delete']>[0]
            options?: Parameters<(typeof client.appstore.v1)['installation.json']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.appstore.v1['installation.json'].delete(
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

export function getPostAppstoreV1RecurringApplicationChargesRecurringApplicationChargeIdUsageChargesJsonKey() {
  return [
    'appstore',
    '/appstore/v1/recurring_application_charges/{recurringApplicationChargeId}/usage_charges.json',
    'POST',
  ] as const
}

export function usePostAppstoreV1RecurringApplicationChargesRecurringApplicationChargeIdUsageChargesJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.appstore.v1.recurring_application_charges
        >['usage_charges.json']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.appstore.v1.recurring_application_charges>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.appstore.v1.recurring_application_charges
            >['usage_charges.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.appstore.v1.recurring_application_charges
          >['usage_charges.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.appstore.v1.recurring_application_charges
          >['usage_charges.json']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPostAppstoreV1RecurringApplicationChargesRecurringApplicationChargeIdUsageChargesJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.appstore.v1.recurring_application_charges
            >['usage_charges.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.appstore.v1.recurring_application_charges
          >['usage_charges.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.appstore.v1.recurring_application_charges
          >['usage_charges.json']['post']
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
              ReturnType<
                typeof client.appstore.v1.recurring_application_charges
              >['usage_charges.json']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.appstore.v1.recurring_application_charges
              >['usage_charges.json']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.appstore.v1
          .recurring_application_charges(params)
          ['usage_charges.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetAppstoreV1ScriptTagsJsonKey() {
  return ['appstore', '/appstore/v1/script_tags.json'] as const
}

export function useGetAppstoreV1ScriptTagsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.appstore.v1)['script_tags.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.appstore.v1)['script_tags.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.appstore.v1)['script_tags.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppstoreV1ScriptTagsJsonKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.appstore.v1)['script_tags.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.appstore.v1['script_tags.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetAppstoreV1ScriptTagsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.appstore.v1)['script_tags.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.appstore.v1)['script_tags.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.appstore.v1)['script_tags.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetAppstoreV1ScriptTagsJsonKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.appstore.v1)['script_tags.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.appstore.v1['script_tags.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostAppstoreV1ScriptTagsJsonKey() {
  return ['appstore', '/appstore/v1/script_tags.json', 'POST'] as const
}

export function usePostAppstoreV1ScriptTagsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.appstore.v1)['script_tags.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.appstore.v1)['script_tags.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.appstore.v1)['script_tags.json']['post']>[0]
      options?: Parameters<(typeof client.appstore.v1)['script_tags.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostAppstoreV1ScriptTagsJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.appstore.v1)['script_tags.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.appstore.v1)['script_tags.json']['post']>[0]
        options?: Parameters<(typeof client.appstore.v1)['script_tags.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.appstore.v1)['script_tags.json']['post']>[0]
            options?: Parameters<(typeof client.appstore.v1)['script_tags.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.appstore.v1['script_tags.json'].post(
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

export function getGetV1InlineScriptTagsJsonKey() {
  return ['v1', '/v1/inline_script_tags.json'] as const
}

export function useGetV1InlineScriptTagsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['inline_script_tags.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['inline_script_tags.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1)['inline_script_tags.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1InlineScriptTagsJsonKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['inline_script_tags.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['inline_script_tags.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1InlineScriptTagsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['inline_script_tags.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['inline_script_tags.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1)['inline_script_tags.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV1InlineScriptTagsJsonKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['inline_script_tags.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['inline_script_tags.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1InlineScriptTagsJsonKey() {
  return ['v1', '/v1/inline_script_tags.json', 'POST'] as const
}

export function usePostV1InlineScriptTagsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['inline_script_tags.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['inline_script_tags.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1)['inline_script_tags.json']['post']>[0]
      options?: Parameters<(typeof client.v1)['inline_script_tags.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1InlineScriptTagsJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['inline_script_tags.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1)['inline_script_tags.json']['post']>[0]
        options?: Parameters<(typeof client.v1)['inline_script_tags.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1)['inline_script_tags.json']['post']>[0]
            options?: Parameters<(typeof client.v1)['inline_script_tags.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['inline_script_tags.json'].post(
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

export function getGetV1ScriptTagsJsonKey() {
  return ['v1', '/v1/script_tags.json'] as const
}

export function useGetV1ScriptTagsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['script_tags.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['script_tags.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1)['script_tags.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1ScriptTagsJsonKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['script_tags.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['script_tags.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV1ScriptTagsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['script_tags.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['script_tags.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v1)['script_tags.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV1ScriptTagsJsonKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['script_tags.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v1['script_tags.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV1ScriptTagsJsonKey() {
  return ['v1', '/v1/script_tags.json', 'POST'] as const
}

export function usePostV1ScriptTagsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v1)['script_tags.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v1)['script_tags.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v1)['script_tags.json']['post']>[0]
      options?: Parameters<(typeof client.v1)['script_tags.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV1ScriptTagsJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v1)['script_tags.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v1)['script_tags.json']['post']>[0]
        options?: Parameters<(typeof client.v1)['script_tags.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v1)['script_tags.json']['post']>[0]
            options?: Parameters<(typeof client.v1)['script_tags.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v1['script_tags.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
