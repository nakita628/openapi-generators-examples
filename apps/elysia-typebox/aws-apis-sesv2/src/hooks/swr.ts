import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getV1Key() {
  return ['v1'] as const
}

export function getV2Key() {
  return ['v2'] as const
}

export function getPostV2EmailMetricsBatchKey() {
  return ['v2', '/v2/email/metrics/batch', 'POST'] as const
}

export function usePostV2EmailMetricsBatch<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.email.metrics.batch.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.email.metrics.batch.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.email.metrics.batch.post>[0]
      options?: Parameters<typeof client.v2.email.metrics.batch.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EmailMetricsBatchKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.email.metrics.batch.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.email.metrics.batch.post>[0]
        options?: Parameters<typeof client.v2.email.metrics.batch.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.email.metrics.batch.post>[0]
            options?: Parameters<typeof client.v2.email.metrics.batch.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.email.metrics.batch.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2EmailConfigurationSetsKey(
  options?: Parameters<(typeof client.v2.email)['configuration-sets']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/email/configuration-sets', keyArgs] as const
}

export function useGetV2EmailConfigurationSets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.email)['configuration-sets']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.email)['configuration-sets']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2.email)['configuration-sets']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmailConfigurationSetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v2.email)['configuration-sets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.email['configuration-sets'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2EmailConfigurationSets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.email)['configuration-sets']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.email)['configuration-sets']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2.email)['configuration-sets']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmailConfigurationSetsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v2.email)['configuration-sets']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.email['configuration-sets'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2EmailConfigurationSetsKey() {
  return ['v2', '/v2/email/configuration-sets', 'POST'] as const
}

export function usePostV2EmailConfigurationSets<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.email)['configuration-sets']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.email)['configuration-sets']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2.email)['configuration-sets']['post']>[0]
      options?: Parameters<(typeof client.v2.email)['configuration-sets']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EmailConfigurationSetsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2.email)['configuration-sets']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2.email)['configuration-sets']['post']>[0]
        options?: Parameters<(typeof client.v2.email)['configuration-sets']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2.email)['configuration-sets']['post']>[0]
            options?: Parameters<(typeof client.v2.email)['configuration-sets']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.email['configuration-sets'].post(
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

export function getGetV2EmailConfigurationSetsConfigurationSetNameEventDestinationsKey(
  params: Parameters<(typeof client.v2.email)['configuration-sets']>[0],
) {
  return [
    'v2',
    '/v2/email/configuration-sets/{ConfigurationSetName}/event-destinations',
    params,
  ] as const
}

export function useGetV2EmailConfigurationSetsConfigurationSetNameEventDestinations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['configuration-sets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmailConfigurationSetsConfigurationSetNameEventDestinationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.email['configuration-sets'](params)['event-destinations'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2EmailConfigurationSetsConfigurationSetNameEventDestinations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['configuration-sets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmailConfigurationSetsConfigurationSetNameEventDestinationsKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.email['configuration-sets'](params)['event-destinations'].get(
            clientOptions,
          )
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2EmailConfigurationSetsConfigurationSetNameEventDestinationsKey() {
  return [
    'v2',
    '/v2/email/configuration-sets/{ConfigurationSetName}/event-destinations',
    'POST',
  ] as const
}

export function usePostV2EmailConfigurationSetsConfigurationSetNameEventDestinations<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['configuration-sets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPostV2EmailConfigurationSetsConfigurationSetNameEventDestinationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']['post']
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
                (typeof client.v2.email)['configuration-sets']
              >['event-destinations']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.v2.email)['configuration-sets']
              >['event-destinations']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.email['configuration-sets'](params)[
          'event-destinations'
        ].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2EmailContactListsContactListNameContactsKey(
  params: Parameters<(typeof client.v2.email)['contact-lists']>[0],
  options?: Parameters<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/email/contact-lists/{ContactListName}/contacts', params, keyArgs] as const
}

export function useGetV2EmailContactListsContactListNameContacts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['contact-lists']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmailContactListsContactListNameContactsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.email['contact-lists'](params).contacts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2EmailContactListsContactListNameContacts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['contact-lists']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmailContactListsContactListNameContactsKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.email['contact-lists'](params).contacts.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2EmailContactListsContactListNameContactsKey() {
  return ['v2', '/v2/email/contact-lists/{ContactListName}/contacts', 'POST'] as const
}

export function usePostV2EmailContactListsContactListNameContacts<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['contact-lists']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EmailContactListsContactListNameContactsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']['post']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']['post']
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
              ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']['post']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.email['contact-lists'](params).contacts.post(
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

export function getGetV2EmailContactListsKey(
  options?: Parameters<(typeof client.v2.email)['contact-lists']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/email/contact-lists', keyArgs] as const
}

export function useGetV2EmailContactLists<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.email)['contact-lists']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.email)['contact-lists']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2.email)['contact-lists']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmailContactListsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v2.email)['contact-lists']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.email['contact-lists'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2EmailContactLists<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.email)['contact-lists']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.email)['contact-lists']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2.email)['contact-lists']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmailContactListsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v2.email)['contact-lists']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.email['contact-lists'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2EmailContactListsKey() {
  return ['v2', '/v2/email/contact-lists', 'POST'] as const
}

export function usePostV2EmailContactLists<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.email)['contact-lists']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.email)['contact-lists']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2.email)['contact-lists']['post']>[0]
      options?: Parameters<(typeof client.v2.email)['contact-lists']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EmailContactListsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2.email)['contact-lists']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2.email)['contact-lists']['post']>[0]
        options?: Parameters<(typeof client.v2.email)['contact-lists']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2.email)['contact-lists']['post']>[0]
            options?: Parameters<(typeof client.v2.email)['contact-lists']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.email['contact-lists'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2EmailCustomVerificationEmailTemplatesKey(
  options?: Parameters<(typeof client.v2.email)['custom-verification-email-templates']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/email/custom-verification-email-templates', keyArgs] as const
}

export function useGetV2EmailCustomVerificationEmailTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v2.email)['custom-verification-email-templates']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.email)['custom-verification-email-templates']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2.email)['custom-verification-email-templates']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmailCustomVerificationEmailTemplatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v2.email)['custom-verification-email-templates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.email['custom-verification-email-templates'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2EmailCustomVerificationEmailTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v2.email)['custom-verification-email-templates']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.email)['custom-verification-email-templates']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2.email)['custom-verification-email-templates']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmailCustomVerificationEmailTemplatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v2.email)['custom-verification-email-templates']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.email['custom-verification-email-templates'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2EmailCustomVerificationEmailTemplatesKey() {
  return ['v2', '/v2/email/custom-verification-email-templates', 'POST'] as const
}

export function usePostV2EmailCustomVerificationEmailTemplates<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v2.email)['custom-verification-email-templates']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.email)['custom-verification-email-templates']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2.email)['custom-verification-email-templates']['post']>[0]
      options?: Parameters<
        (typeof client.v2.email)['custom-verification-email-templates']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EmailCustomVerificationEmailTemplatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.v2.email)['custom-verification-email-templates']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2.email)['custom-verification-email-templates']['post']>[0]
        options?: Parameters<
          (typeof client.v2.email)['custom-verification-email-templates']['post']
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
              (typeof client.v2.email)['custom-verification-email-templates']['post']
            >[0]
            options?: Parameters<
              (typeof client.v2.email)['custom-verification-email-templates']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.email['custom-verification-email-templates'].post(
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

export function getGetV2EmailDedicatedIpPoolsKey(
  options?: Parameters<(typeof client.v2.email)['dedicated-ip-pools']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/email/dedicated-ip-pools', keyArgs] as const
}

export function useGetV2EmailDedicatedIpPools<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.email)['dedicated-ip-pools']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.email)['dedicated-ip-pools']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2.email)['dedicated-ip-pools']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmailDedicatedIpPoolsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v2.email)['dedicated-ip-pools']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.email['dedicated-ip-pools'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2EmailDedicatedIpPools<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.email)['dedicated-ip-pools']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.email)['dedicated-ip-pools']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2.email)['dedicated-ip-pools']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmailDedicatedIpPoolsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v2.email)['dedicated-ip-pools']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.email['dedicated-ip-pools'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2EmailDedicatedIpPoolsKey() {
  return ['v2', '/v2/email/dedicated-ip-pools', 'POST'] as const
}

export function usePostV2EmailDedicatedIpPools<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.email)['dedicated-ip-pools']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.email)['dedicated-ip-pools']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2.email)['dedicated-ip-pools']['post']>[0]
      options?: Parameters<(typeof client.v2.email)['dedicated-ip-pools']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EmailDedicatedIpPoolsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2.email)['dedicated-ip-pools']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2.email)['dedicated-ip-pools']['post']>[0]
        options?: Parameters<(typeof client.v2.email)['dedicated-ip-pools']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2.email)['dedicated-ip-pools']['post']>[0]
            options?: Parameters<(typeof client.v2.email)['dedicated-ip-pools']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.email['dedicated-ip-pools'].post(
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

export function getPostV2EmailDeliverabilityDashboardTestKey() {
  return ['v2', '/v2/email/deliverability-dashboard/test', 'POST'] as const
}

export function usePostV2EmailDeliverabilityDashboardTest<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v2.email)['deliverability-dashboard']['test']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.email)['deliverability-dashboard']['test']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2.email)['deliverability-dashboard']['test']['post']>[0]
      options?: Parameters<(typeof client.v2.email)['deliverability-dashboard']['test']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EmailDeliverabilityDashboardTestKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2.email)['deliverability-dashboard']['test']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2.email)['deliverability-dashboard']['test']['post']>[0]
        options?: Parameters<
          (typeof client.v2.email)['deliverability-dashboard']['test']['post']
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
              (typeof client.v2.email)['deliverability-dashboard']['test']['post']
            >[0]
            options?: Parameters<
              (typeof client.v2.email)['deliverability-dashboard']['test']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.email['deliverability-dashboard'].test.post(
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

export function getGetV2EmailIdentitiesKey(
  options?: Parameters<typeof client.v2.email.identities.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/email/identities', keyArgs] as const
}

export function useGetV2EmailIdentities<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.email.identities.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.email.identities.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.email.identities.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmailIdentitiesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.email.identities.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.email.identities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2EmailIdentities<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.email.identities.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.email.identities.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.email.identities.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmailIdentitiesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.email.identities.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.email.identities.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2EmailIdentitiesKey() {
  return ['v2', '/v2/email/identities', 'POST'] as const
}

export function usePostV2EmailIdentities<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.email.identities.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.email.identities.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.email.identities.post>[0]
      options?: Parameters<typeof client.v2.email.identities.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EmailIdentitiesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.email.identities.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.email.identities.post>[0]
        options?: Parameters<typeof client.v2.email.identities.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.email.identities.post>[0]
            options?: Parameters<typeof client.v2.email.identities.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.email.identities.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV2EmailIdentitiesEmailIdentityPoliciesPolicyNameKey() {
  return ['v2', '/v2/email/identities/{EmailIdentity}/policies/{PolicyName}', 'PUT'] as const
}

export function usePutV2EmailIdentitiesEmailIdentityPoliciesPolicyName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.email.identities>['policies']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.email.identities>[0],
  params2: Parameters<ReturnType<typeof client.v2.email.identities>['policies']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.email.identities>['policies']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.email.identities>['policies']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.email.identities>['policies']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2EmailIdentitiesEmailIdentityPoliciesPolicyNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.email.identities>['policies']>['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.email.identities>['policies']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.email.identities>['policies']>['put']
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
              ReturnType<ReturnType<typeof client.v2.email.identities>['policies']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.email.identities>['policies']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.email
          .identities(params)
          .policies(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2EmailIdentitiesEmailIdentityPoliciesPolicyNameKey() {
  return ['v2', '/v2/email/identities/{EmailIdentity}/policies/{PolicyName}', 'POST'] as const
}

export function usePostV2EmailIdentitiesEmailIdentityPoliciesPolicyName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.email.identities>['policies']>['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.email.identities>[0],
  params2: Parameters<ReturnType<typeof client.v2.email.identities>['policies']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.email.identities>['policies']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.email.identities>['policies']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.email.identities>['policies']>['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EmailIdentitiesEmailIdentityPoliciesPolicyNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<ReturnType<typeof client.v2.email.identities>['policies']>['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<typeof client.v2.email.identities>['policies']>['post']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.email.identities>['policies']>['post']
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
              ReturnType<ReturnType<typeof client.v2.email.identities>['policies']>['post']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.email.identities>['policies']>['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.email
          .identities(params)
          .policies(params2)
          .post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2EmailIdentitiesEmailIdentityPoliciesPolicyNameKey() {
  return ['v2', '/v2/email/identities/{EmailIdentity}/policies/{PolicyName}', 'DELETE'] as const
}

export function useDeleteV2EmailIdentitiesEmailIdentityPoliciesPolicyName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<ReturnType<typeof client.v2.email.identities>['policies']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.email.identities>[0],
  params2: Parameters<ReturnType<typeof client.v2.email.identities>['policies']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.email.identities>['policies']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.email.identities>['policies']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.email.identities>['policies']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2EmailIdentitiesEmailIdentityPoliciesPolicyNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<typeof client.v2.email.identities>['policies']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<typeof client.v2.email.identities>['policies']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<typeof client.v2.email.identities>['policies']>['delete']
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
              ReturnType<ReturnType<typeof client.v2.email.identities>['policies']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<typeof client.v2.email.identities>['policies']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.email
          .identities(params)
          .policies(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2EmailTemplatesKey(
  options?: Parameters<typeof client.v2.email.templates.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/email/templates', keyArgs] as const
}

export function useGetV2EmailTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.email.templates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.email.templates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.email.templates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmailTemplatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.email.templates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.email.templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2EmailTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.email.templates.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.email.templates.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.email.templates.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmailTemplatesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.email.templates.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.email.templates.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2EmailTemplatesKey() {
  return ['v2', '/v2/email/templates', 'POST'] as const
}

export function usePostV2EmailTemplates<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.email.templates.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.email.templates.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.email.templates.post>[0]
      options?: Parameters<typeof client.v2.email.templates.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EmailTemplatesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.email.templates.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.email.templates.post>[0]
        options?: Parameters<typeof client.v2.email.templates.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.email.templates.post>[0]
            options?: Parameters<typeof client.v2.email.templates.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.email.templates.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2EmailImportJobsKey(
  options?: Parameters<(typeof client.v2.email)['import-jobs']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/email/import-jobs', keyArgs] as const
}

export function useGetV2EmailImportJobs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.email)['import-jobs']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.email)['import-jobs']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2.email)['import-jobs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmailImportJobsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v2.email)['import-jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.email['import-jobs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2EmailImportJobs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.email)['import-jobs']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.email)['import-jobs']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2.email)['import-jobs']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmailImportJobsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v2.email)['import-jobs']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.email['import-jobs'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2EmailImportJobsKey() {
  return ['v2', '/v2/email/import-jobs', 'POST'] as const
}

export function usePostV2EmailImportJobs<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.email)['import-jobs']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.email)['import-jobs']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2.email)['import-jobs']['post']>[0]
      options?: Parameters<(typeof client.v2.email)['import-jobs']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EmailImportJobsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2.email)['import-jobs']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2.email)['import-jobs']['post']>[0]
        options?: Parameters<(typeof client.v2.email)['import-jobs']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2.email)['import-jobs']['post']>[0]
            options?: Parameters<(typeof client.v2.email)['import-jobs']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.email['import-jobs'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2EmailConfigurationSetsConfigurationSetNameKey(
  params: Parameters<(typeof client.v2.email)['configuration-sets']>[0],
) {
  return ['v2', '/v2/email/configuration-sets/{ConfigurationSetName}', params] as const
}

export function useGetV2EmailConfigurationSetsConfigurationSetName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.email)['configuration-sets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['configuration-sets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.email)['configuration-sets']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2.email)['configuration-sets']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmailConfigurationSetsConfigurationSetNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.email)['configuration-sets']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.email['configuration-sets'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2EmailConfigurationSetsConfigurationSetName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.email)['configuration-sets']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['configuration-sets']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.email)['configuration-sets']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2.email)['configuration-sets']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmailConfigurationSetsConfigurationSetNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.email)['configuration-sets']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.email['configuration-sets'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2EmailConfigurationSetsConfigurationSetNameKey() {
  return ['v2', '/v2/email/configuration-sets/{ConfigurationSetName}', 'DELETE'] as const
}

export function useDeleteV2EmailConfigurationSetsConfigurationSetName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.email)['configuration-sets']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['configuration-sets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.email)['configuration-sets']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v2.email)['configuration-sets']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client.v2.email)['configuration-sets']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2EmailConfigurationSetsConfigurationSetNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.email)['configuration-sets']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v2.email)['configuration-sets']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client.v2.email)['configuration-sets']>['delete']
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
              ReturnType<(typeof client.v2.email)['configuration-sets']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v2.email)['configuration-sets']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.email['configuration-sets'](params).delete(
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

export function getPutV2EmailConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameKey() {
  return [
    'v2',
    '/v2/email/configuration-sets/{ConfigurationSetName}/event-destinations/{EventDestinationName}',
    'PUT',
  ] as const
}

export function usePutV2EmailConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']
        >['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['configuration-sets']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']
          >['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getPutV2EmailConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']
            >['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']
          >['put']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']
          >['put']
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
                ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']
              >['put']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']
              >['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.email['configuration-sets'](params)
          ['event-destinations'](params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2EmailConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameKey() {
  return [
    'v2',
    '/v2/email/configuration-sets/{ConfigurationSetName}/event-destinations/{EventDestinationName}',
    'DELETE',
  ] as const
}

export function useDeleteV2EmailConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']
        >['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['configuration-sets']>[0],
  params2: Parameters<
    ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']
  >[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']
          >['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ??
    getDeleteV2EmailConfigurationSetsConfigurationSetNameEventDestinationsEventDestinationNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']
            >['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']
          >['delete']
        >[0]
        options?: Parameters<
          ReturnType<
            ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']
          >['delete']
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
                ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.v2.email)['configuration-sets']>['event-destinations']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.email['configuration-sets'](params)
          ['event-destinations'](params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2EmailContactListsContactListNameContactsEmailAddressKey(
  params: Parameters<(typeof client.v2.email)['contact-lists']>[0],
  params2: Parameters<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>[0],
) {
  return [
    'v2',
    '/v2/email/contact-lists/{ContactListName}/contacts/{EmailAddress}',
    params,
    params2,
  ] as const
}

export function useGetV2EmailContactListsContactListNameContactsEmailAddress<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['contact-lists']>[0],
  params2: Parameters<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmailContactListsContactListNameContactsEmailAddressKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.email['contact-lists'](params)
          .contacts(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2EmailContactListsContactListNameContactsEmailAddress<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['contact-lists']>[0],
  params2: Parameters<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmailContactListsContactListNameContactsEmailAddressKey(params, params2)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.email['contact-lists'](params)
          .contacts(params2)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2EmailContactListsContactListNameContactsEmailAddressKey() {
  return ['v2', '/v2/email/contact-lists/{ContactListName}/contacts/{EmailAddress}', 'PUT'] as const
}

export function usePutV2EmailContactListsContactListNameContactsEmailAddress<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['contact-lists']>[0],
  params2: Parameters<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2EmailContactListsContactListNameContactsEmailAddressKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>['put']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>['put']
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
              ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>['put']
            >[0]
            options?: Parameters<
              ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.email['contact-lists'](params)
          .contacts(params2)
          .put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2EmailContactListsContactListNameContactsEmailAddressKey() {
  return [
    'v2',
    '/v2/email/contact-lists/{ContactListName}/contacts/{EmailAddress}',
    'DELETE',
  ] as const
}

export function useDeleteV2EmailContactListsContactListNameContactsEmailAddress<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['contact-lists']>[0],
  params2: Parameters<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2EmailContactListsContactListNameContactsEmailAddressKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']>['delete']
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
                ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']
              >['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                ReturnType<(typeof client.v2.email)['contact-lists']>['contacts']
              >['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.email['contact-lists'](params)
          .contacts(params2)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2EmailContactListsContactListNameKey(
  params: Parameters<(typeof client.v2.email)['contact-lists']>[0],
) {
  return ['v2', '/v2/email/contact-lists/{ContactListName}', params] as const
}

export function useGetV2EmailContactListsContactListName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['contact-lists']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2.email)['contact-lists']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmailContactListsContactListNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.email['contact-lists'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2EmailContactListsContactListName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['contact-lists']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2.email)['contact-lists']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmailContactListsContactListNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.email['contact-lists'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2EmailContactListsContactListNameKey() {
  return ['v2', '/v2/email/contact-lists/{ContactListName}', 'PUT'] as const
}

export function usePutV2EmailContactListsContactListName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['put']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['contact-lists']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2.email)['contact-lists']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.v2.email)['contact-lists']>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2EmailContactListsContactListNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2.email)['contact-lists']>['put']>[0]
        options?: Parameters<ReturnType<(typeof client.v2.email)['contact-lists']>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<(typeof client.v2.email)['contact-lists']>['put']>[0]
            options?: Parameters<ReturnType<(typeof client.v2.email)['contact-lists']>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.email['contact-lists'](params).put(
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

export function getDeleteV2EmailContactListsContactListNameKey() {
  return ['v2', '/v2/email/contact-lists/{ContactListName}', 'DELETE'] as const
}

export function useDeleteV2EmailContactListsContactListName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['contact-lists']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v2.email)['contact-lists']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v2.email)['contact-lists']>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2EmailContactListsContactListNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.email)['contact-lists']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v2.email)['contact-lists']>['delete']>[0]
        options?: Parameters<ReturnType<(typeof client.v2.email)['contact-lists']>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<(typeof client.v2.email)['contact-lists']>['delete']>[0]
            options?: Parameters<ReturnType<(typeof client.v2.email)['contact-lists']>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.email['contact-lists'](params).delete(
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

export function getGetV2EmailCustomVerificationEmailTemplatesTemplateNameKey(
  params: Parameters<(typeof client.v2.email)['custom-verification-email-templates']>[0],
) {
  return ['v2', '/v2/email/custom-verification-email-templates/{TemplateName}', params] as const
}

export function useGetV2EmailCustomVerificationEmailTemplatesTemplateName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.email)['custom-verification-email-templates']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['custom-verification-email-templates']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2.email)['custom-verification-email-templates']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v2.email)['custom-verification-email-templates']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmailCustomVerificationEmailTemplatesTemplateNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2.email)['custom-verification-email-templates']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.email['custom-verification-email-templates'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2EmailCustomVerificationEmailTemplatesTemplateName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.email)['custom-verification-email-templates']>['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['custom-verification-email-templates']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2.email)['custom-verification-email-templates']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v2.email)['custom-verification-email-templates']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmailCustomVerificationEmailTemplatesTemplateNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2.email)['custom-verification-email-templates']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.email['custom-verification-email-templates'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2EmailCustomVerificationEmailTemplatesTemplateNameKey() {
  return ['v2', '/v2/email/custom-verification-email-templates/{TemplateName}', 'PUT'] as const
}

export function usePutV2EmailCustomVerificationEmailTemplatesTemplateName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.email)['custom-verification-email-templates']>['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['custom-verification-email-templates']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2.email)['custom-verification-email-templates']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v2.email)['custom-verification-email-templates']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2.email)['custom-verification-email-templates']>['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2EmailCustomVerificationEmailTemplatesTemplateNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2.email)['custom-verification-email-templates']>['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v2.email)['custom-verification-email-templates']>['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2.email)['custom-verification-email-templates']>['put']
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
              ReturnType<(typeof client.v2.email)['custom-verification-email-templates']>['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v2.email)['custom-verification-email-templates']>['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.email['custom-verification-email-templates'](
          params,
        ).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2EmailCustomVerificationEmailTemplatesTemplateNameKey() {
  return ['v2', '/v2/email/custom-verification-email-templates/{TemplateName}', 'DELETE'] as const
}

export function useDeleteV2EmailCustomVerificationEmailTemplatesTemplateName<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.email)['custom-verification-email-templates']>['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['custom-verification-email-templates']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2.email)['custom-verification-email-templates']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v2.email)['custom-verification-email-templates']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2.email)['custom-verification-email-templates']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2EmailCustomVerificationEmailTemplatesTemplateNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2.email)['custom-verification-email-templates']>['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<
          ReturnType<(typeof client.v2.email)['custom-verification-email-templates']>['delete']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2.email)['custom-verification-email-templates']>['delete']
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
              ReturnType<(typeof client.v2.email)['custom-verification-email-templates']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v2.email)['custom-verification-email-templates']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.email['custom-verification-email-templates'](
          params,
        ).delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2EmailDedicatedIpPoolsPoolNameKey(
  params: Parameters<(typeof client.v2.email)['dedicated-ip-pools']>[0],
) {
  return ['v2', '/v2/email/dedicated-ip-pools/{PoolName}', params] as const
}

export function useGetV2EmailDedicatedIpPoolsPoolName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.email)['dedicated-ip-pools']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['dedicated-ip-pools']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.email)['dedicated-ip-pools']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2.email)['dedicated-ip-pools']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmailDedicatedIpPoolsPoolNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.email)['dedicated-ip-pools']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.email['dedicated-ip-pools'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2EmailDedicatedIpPoolsPoolName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.email)['dedicated-ip-pools']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['dedicated-ip-pools']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.email)['dedicated-ip-pools']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2.email)['dedicated-ip-pools']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmailDedicatedIpPoolsPoolNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.email)['dedicated-ip-pools']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.email['dedicated-ip-pools'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2EmailDedicatedIpPoolsPoolNameKey() {
  return ['v2', '/v2/email/dedicated-ip-pools/{PoolName}', 'DELETE'] as const
}

export function useDeleteV2EmailDedicatedIpPoolsPoolName<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.email)['dedicated-ip-pools']>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['dedicated-ip-pools']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.email)['dedicated-ip-pools']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v2.email)['dedicated-ip-pools']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client.v2.email)['dedicated-ip-pools']>['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2EmailDedicatedIpPoolsPoolNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.email)['dedicated-ip-pools']>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<(typeof client.v2.email)['dedicated-ip-pools']>['delete']>[0]
        options?: Parameters<
          ReturnType<(typeof client.v2.email)['dedicated-ip-pools']>['delete']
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
              ReturnType<(typeof client.v2.email)['dedicated-ip-pools']>['delete']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v2.email)['dedicated-ip-pools']>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.email['dedicated-ip-pools'](params).delete(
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

export function getGetV2EmailIdentitiesEmailIdentityKey(
  params: Parameters<typeof client.v2.email.identities>[0],
) {
  return ['v2', '/v2/email/identities/{EmailIdentity}', params] as const
}

export function useGetV2EmailIdentitiesEmailIdentity<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.email.identities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.email.identities>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.email.identities>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.email.identities>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmailIdentitiesEmailIdentityKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.email.identities>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.email.identities(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2EmailIdentitiesEmailIdentity<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.email.identities>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.email.identities>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.email.identities>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.email.identities>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmailIdentitiesEmailIdentityKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.email.identities>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.email.identities(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2EmailIdentitiesEmailIdentityKey() {
  return ['v2', '/v2/email/identities/{EmailIdentity}', 'DELETE'] as const
}

export function useDeleteV2EmailIdentitiesEmailIdentity<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.email.identities>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.email.identities>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.email.identities>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.email.identities>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.email.identities>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2EmailIdentitiesEmailIdentityKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.email.identities>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.email.identities>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.email.identities>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.email.identities>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.email.identities>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.email
          .identities(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2EmailTemplatesTemplateNameKey(
  params: Parameters<typeof client.v2.email.templates>[0],
) {
  return ['v2', '/v2/email/templates/{TemplateName}', params] as const
}

export function useGetV2EmailTemplatesTemplateName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.email.templates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.email.templates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.email.templates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.email.templates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmailTemplatesTemplateNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.email.templates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.email.templates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2EmailTemplatesTemplateName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.email.templates>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.email.templates>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.email.templates>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.email.templates>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmailTemplatesTemplateNameKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.email.templates>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.email.templates(params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2EmailTemplatesTemplateNameKey() {
  return ['v2', '/v2/email/templates/{TemplateName}', 'PUT'] as const
}

export function usePutV2EmailTemplatesTemplateName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.email.templates>['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.email.templates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.email.templates>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.email.templates>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.email.templates>['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2EmailTemplatesTemplateNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.email.templates>['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.email.templates>['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.email.templates>['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.email.templates>['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.email.templates>['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.email.templates(params).put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2EmailTemplatesTemplateNameKey() {
  return ['v2', '/v2/email/templates/{TemplateName}', 'DELETE'] as const
}

export function useDeleteV2EmailTemplatesTemplateName<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.email.templates>['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.email.templates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.email.templates>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.email.templates>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.email.templates>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2EmailTemplatesTemplateNameKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.email.templates>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.email.templates>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.email.templates>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.email.templates>['delete']>[0]
            options?: Parameters<ReturnType<typeof client.v2.email.templates>['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.email
          .templates(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2EmailSuppressionAddressesEmailAddressKey(
  params: Parameters<typeof client.v2.email.suppression.addresses>[0],
) {
  return ['v2', '/v2/email/suppression/addresses/{EmailAddress}', params] as const
}

export function useGetV2EmailSuppressionAddressesEmailAddress<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.email.suppression.addresses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.email.suppression.addresses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.email.suppression.addresses>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.email.suppression.addresses>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmailSuppressionAddressesEmailAddressKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.email.suppression.addresses>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.email.suppression
          .addresses(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2EmailSuppressionAddressesEmailAddress<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.email.suppression.addresses>['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.email.suppression.addresses>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.email.suppression.addresses>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.email.suppression.addresses>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmailSuppressionAddressesEmailAddressKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.email.suppression.addresses>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.email.suppression
          .addresses(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getDeleteV2EmailSuppressionAddressesEmailAddressKey() {
  return ['v2', '/v2/email/suppression/addresses/{EmailAddress}', 'DELETE'] as const
}

export function useDeleteV2EmailSuppressionAddressesEmailAddress<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.email.suppression.addresses>['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.email.suppression.addresses>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.email.suppression.addresses>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.email.suppression.addresses>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.email.suppression.addresses>['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2EmailSuppressionAddressesEmailAddressKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.email.suppression.addresses>['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<ReturnType<typeof client.v2.email.suppression.addresses>['delete']>[0]
        options?: Parameters<ReturnType<typeof client.v2.email.suppression.addresses>['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<ReturnType<typeof client.v2.email.suppression.addresses>['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2.email.suppression.addresses>['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.email.suppression
          .addresses(params)
          .delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetV2EmailAccountKey() {
  return ['v2', '/v2/email/account'] as const
}

export function useGetV2EmailAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.email.account.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.email.account.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.email.account.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2EmailAccountKey() : customKey) : null
  return {
    swrKey,
    ...useSWR<
      Extract<Awaited<ReturnType<typeof client.v2.email.account.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.email.account.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2EmailAccount<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.email.account.get>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.email.account.get>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.email.account.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false ? (customKey === undefined ? getGetV2EmailAccountKey() : customKey) : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<Awaited<ReturnType<typeof client.v2.email.account.get>>, { error: null }>['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.email.account.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2EmailDeliverabilityDashboardBlacklistReportBlacklistItemNamesKey(
  options: Parameters<
    (typeof client.v2.email)['deliverability-dashboard']['blacklist-report#BlacklistItemNames']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/email/deliverability-dashboard/blacklist-report#BlacklistItemNames',
    keyArgs,
  ] as const
}

export function useGetV2EmailDeliverabilityDashboardBlacklistReportBlacklistItemNames<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v2.email)['deliverability-dashboard']['blacklist-report#BlacklistItemNames']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v2.email)['deliverability-dashboard']['blacklist-report#BlacklistItemNames']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.v2.email)['deliverability-dashboard']['blacklist-report#BlacklistItemNames']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmailDeliverabilityDashboardBlacklistReportBlacklistItemNamesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.v2.email)['deliverability-dashboard']['blacklist-report#BlacklistItemNames']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.email['deliverability-dashboard'][
            'blacklist-report#BlacklistItemNames'
          ].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2EmailDeliverabilityDashboardBlacklistReportBlacklistItemNames<
  TError = Exclude<
    Awaited<
      ReturnType<
        (typeof client.v2.email)['deliverability-dashboard']['blacklist-report#BlacklistItemNames']['get']
      >
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<
          (typeof client.v2.email)['deliverability-dashboard']['blacklist-report#BlacklistItemNames']['get']
        >
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<
    (typeof client.v2.email)['deliverability-dashboard']['blacklist-report#BlacklistItemNames']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmailDeliverabilityDashboardBlacklistReportBlacklistItemNamesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            (typeof client.v2.email)['deliverability-dashboard']['blacklist-report#BlacklistItemNames']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.email['deliverability-dashboard'][
            'blacklist-report#BlacklistItemNames'
          ].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2EmailDedicatedIpsIPKey(
  params: Parameters<(typeof client.v2.email)['dedicated-ips']>[0],
) {
  return ['v2', '/v2/email/dedicated-ips/{IP}', params] as const
}

export function useGetV2EmailDedicatedIpsIP<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.email)['dedicated-ips']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['dedicated-ips']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.email)['dedicated-ips']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2.email)['dedicated-ips']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmailDedicatedIpsIPKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.email)['dedicated-ips']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.email['dedicated-ips'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2EmailDedicatedIpsIP<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.email)['dedicated-ips']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['dedicated-ips']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.email)['dedicated-ips']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2.email)['dedicated-ips']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmailDedicatedIpsIPKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.email)['dedicated-ips']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.email['dedicated-ips'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2EmailDedicatedIpsKey(
  options?: Parameters<(typeof client.v2.email)['dedicated-ips']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/email/dedicated-ips', keyArgs] as const
}

export function useGetV2EmailDedicatedIps<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.email)['dedicated-ips']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.email)['dedicated-ips']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2.email)['dedicated-ips']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmailDedicatedIpsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v2.email)['dedicated-ips']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.email['dedicated-ips'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2EmailDedicatedIps<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.email)['dedicated-ips']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.email)['dedicated-ips']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2.email)['dedicated-ips']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmailDedicatedIpsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v2.email)['dedicated-ips']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.email['dedicated-ips'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2EmailDeliverabilityDashboardKey() {
  return ['v2', '/v2/email/deliverability-dashboard'] as const
}

export function useGetV2EmailDeliverabilityDashboard<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.email)['deliverability-dashboard']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.email)['deliverability-dashboard']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2.email)['deliverability-dashboard']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmailDeliverabilityDashboardKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v2.email)['deliverability-dashboard']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.email['deliverability-dashboard'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2EmailDeliverabilityDashboard<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.email)['deliverability-dashboard']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.email)['deliverability-dashboard']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.v2.email)['deliverability-dashboard']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmailDeliverabilityDashboardKey()
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v2.email)['deliverability-dashboard']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.email['deliverability-dashboard'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2EmailDeliverabilityDashboardKey() {
  return ['v2', '/v2/email/deliverability-dashboard', 'PUT'] as const
}

export function usePutV2EmailDeliverabilityDashboard<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.email)['deliverability-dashboard']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.email)['deliverability-dashboard']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2.email)['deliverability-dashboard']['put']>[0]
      options?: Parameters<(typeof client.v2.email)['deliverability-dashboard']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2EmailDeliverabilityDashboardKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2.email)['deliverability-dashboard']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2.email)['deliverability-dashboard']['put']>[0]
        options?: Parameters<(typeof client.v2.email)['deliverability-dashboard']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2.email)['deliverability-dashboard']['put']>[0]
            options?: Parameters<(typeof client.v2.email)['deliverability-dashboard']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.email['deliverability-dashboard'].put(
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

export function getGetV2EmailDeliverabilityDashboardTestReportsReportIdKey(
  params: Parameters<(typeof client.v2.email)['deliverability-dashboard']['test-reports']>[0],
) {
  return ['v2', '/v2/email/deliverability-dashboard/test-reports/{ReportId}', params] as const
}

export function useGetV2EmailDeliverabilityDashboardTestReportsReportId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.email)['deliverability-dashboard']['test-reports']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['deliverability-dashboard']['test-reports']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2.email)['deliverability-dashboard']['test-reports']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v2.email)['deliverability-dashboard']['test-reports']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmailDeliverabilityDashboardTestReportsReportIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2.email)['deliverability-dashboard']['test-reports']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.email['deliverability-dashboard']
          ['test-reports'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2EmailDeliverabilityDashboardTestReportsReportId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.email)['deliverability-dashboard']['test-reports']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['deliverability-dashboard']['test-reports']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2.email)['deliverability-dashboard']['test-reports']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v2.email)['deliverability-dashboard']['test-reports']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmailDeliverabilityDashboardTestReportsReportIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2.email)['deliverability-dashboard']['test-reports']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.email['deliverability-dashboard']
          ['test-reports'](params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2EmailDeliverabilityDashboardCampaignsCampaignIdKey(
  params: Parameters<(typeof client.v2.email)['deliverability-dashboard']['campaigns']>[0],
) {
  return ['v2', '/v2/email/deliverability-dashboard/campaigns/{CampaignId}', params] as const
}

export function useGetV2EmailDeliverabilityDashboardCampaignsCampaignId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.email)['deliverability-dashboard']['campaigns']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['deliverability-dashboard']['campaigns']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2.email)['deliverability-dashboard']['campaigns']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v2.email)['deliverability-dashboard']['campaigns']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmailDeliverabilityDashboardCampaignsCampaignIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2.email)['deliverability-dashboard']['campaigns']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.email['deliverability-dashboard']
          .campaigns(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2EmailDeliverabilityDashboardCampaignsCampaignId<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.email)['deliverability-dashboard']['campaigns']>['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['deliverability-dashboard']['campaigns']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2.email)['deliverability-dashboard']['campaigns']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<(typeof client.v2.email)['deliverability-dashboard']['campaigns']>['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmailDeliverabilityDashboardCampaignsCampaignIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2.email)['deliverability-dashboard']['campaigns']>['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.email['deliverability-dashboard']
          .campaigns(params)
          .get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2EmailIdentitiesEmailIdentityPoliciesKey(
  params: Parameters<typeof client.v2.email.identities>[0],
) {
  return ['v2', '/v2/email/identities/{EmailIdentity}/policies', params] as const
}

export function useGetV2EmailIdentitiesEmailIdentityPolicies<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.email.identities>['policies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.email.identities>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.email.identities>['policies']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.email.identities>['policies']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmailIdentitiesEmailIdentityPoliciesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.email.identities>['policies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.email.identities(params).policies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2EmailIdentitiesEmailIdentityPolicies<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.email.identities>['policies']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.email.identities>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.email.identities>['policies']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.v2.email.identities>['policies']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmailIdentitiesEmailIdentityPoliciesKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.email.identities>['policies']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.email.identities(params).policies.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2EmailImportJobsJobIdKey(
  params: Parameters<(typeof client.v2.email)['import-jobs']>[0],
) {
  return ['v2', '/v2/email/import-jobs/{JobId}', params] as const
}

export function useGetV2EmailImportJobsJobId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.email)['import-jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['import-jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.email)['import-jobs']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2.email)['import-jobs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmailImportJobsJobIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.email)['import-jobs']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.email['import-jobs'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2EmailImportJobsJobId<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<(typeof client.v2.email)['import-jobs']>['get']>>['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['import-jobs']>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.email)['import-jobs']>['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<(typeof client.v2.email)['import-jobs']>['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmailImportJobsJobIdKey(params)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.email)['import-jobs']>['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.email['import-jobs'](params).get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2EmailDeliverabilityDashboardTestReportsKey(
  options?: Parameters<
    (typeof client.v2.email)['deliverability-dashboard']['test-reports']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/email/deliverability-dashboard/test-reports', keyArgs] as const
}

export function useGetV2EmailDeliverabilityDashboardTestReports<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v2.email)['deliverability-dashboard']['test-reports']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.v2.email)['deliverability-dashboard']['test-reports']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.v2.email)['deliverability-dashboard']['test-reports']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmailDeliverabilityDashboardTestReportsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.v2.email)['deliverability-dashboard']['test-reports']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.email['deliverability-dashboard']['test-reports'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2EmailDeliverabilityDashboardTestReports<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v2.email)['deliverability-dashboard']['test-reports']['get']>
    >['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<
        ReturnType<(typeof client.v2.email)['deliverability-dashboard']['test-reports']['get']>
      >,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<
    (typeof client.v2.email)['deliverability-dashboard']['test-reports']['get']
  >[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmailDeliverabilityDashboardTestReportsKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.v2.email)['deliverability-dashboard']['test-reports']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.v2.email['deliverability-dashboard']['test-reports'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetV2EmailDeliverabilityDashboardDomainsSubscribedDomainCampaignsStartDateEndDateKey(
  params: Parameters<(typeof client.v2.email)['deliverability-dashboard']['domains']>[0],
  options: Parameters<
    ReturnType<
      (typeof client.v2.email)['deliverability-dashboard']['domains']
    >['campaigns#StartDate&EndDate']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'v2',
    '/v2/email/deliverability-dashboard/domains/{SubscribedDomain}/campaigns#StartDate&EndDate',
    params,
    keyArgs,
  ] as const
}

export function useGetV2EmailDeliverabilityDashboardDomainsSubscribedDomainCampaignsStartDateEndDate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2.email)['deliverability-dashboard']['domains']
        >['campaigns#StartDate&EndDate']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['deliverability-dashboard']['domains']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2.email)['deliverability-dashboard']['domains']
            >['campaigns#StartDate&EndDate']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        (typeof client.v2.email)['deliverability-dashboard']['domains']
      >['campaigns#StartDate&EndDate']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmailDeliverabilityDashboardDomainsSubscribedDomainCampaignsStartDateEndDateKey(
            params,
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
              (typeof client.v2.email)['deliverability-dashboard']['domains']
            >['campaigns#StartDate&EndDate']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.email['deliverability-dashboard']
          .domains(params)
          ['campaigns#StartDate&EndDate'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2EmailDeliverabilityDashboardDomainsSubscribedDomainCampaignsStartDateEndDate<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          (typeof client.v2.email)['deliverability-dashboard']['domains']
        >['campaigns#StartDate&EndDate']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['deliverability-dashboard']['domains']>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              (typeof client.v2.email)['deliverability-dashboard']['domains']
            >['campaigns#StartDate&EndDate']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        (typeof client.v2.email)['deliverability-dashboard']['domains']
      >['campaigns#StartDate&EndDate']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmailDeliverabilityDashboardDomainsSubscribedDomainCampaignsStartDateEndDateKey(
            params,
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
              (typeof client.v2.email)['deliverability-dashboard']['domains']
            >['campaigns#StartDate&EndDate']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.email['deliverability-dashboard']
          .domains(params)
          ['campaigns#StartDate&EndDate'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostV2EmailVdmRecommendationsKey() {
  return ['v2', '/v2/email/vdm/recommendations', 'POST'] as const
}

export function usePostV2EmailVdmRecommendations<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.email.vdm.recommendations.post>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.email.vdm.recommendations.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.email.vdm.recommendations.post>[0]
      options?: Parameters<typeof client.v2.email.vdm.recommendations.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EmailVdmRecommendationsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.email.vdm.recommendations.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.email.vdm.recommendations.post>[0]
        options?: Parameters<typeof client.v2.email.vdm.recommendations.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.email.vdm.recommendations.post>[0]
            options?: Parameters<typeof client.v2.email.vdm.recommendations.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.email.vdm.recommendations.post(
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

export function getGetV2EmailSuppressionAddressesKey(
  options?: Parameters<typeof client.v2.email.suppression.addresses.get>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/email/suppression/addresses', keyArgs] as const
}

export function useGetV2EmailSuppressionAddresses<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.email.suppression.addresses.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.email.suppression.addresses.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.email.suppression.addresses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmailSuppressionAddressesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<typeof client.v2.email.suppression.addresses.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.email.suppression.addresses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2EmailSuppressionAddresses<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.email.suppression.addresses.get>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.email.suppression.addresses.get>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<typeof client.v2.email.suppression.addresses.get>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmailSuppressionAddressesKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<typeof client.v2.email.suppression.addresses.get>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.email.suppression.addresses.get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2EmailSuppressionAddressesKey() {
  return ['v2', '/v2/email/suppression/addresses', 'PUT'] as const
}

export function usePutV2EmailSuppressionAddresses<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.email.suppression.addresses.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.email.suppression.addresses.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.email.suppression.addresses.put>[0]
      options?: Parameters<typeof client.v2.email.suppression.addresses.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2EmailSuppressionAddressesKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.email.suppression.addresses.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.email.suppression.addresses.put>[0]
        options?: Parameters<typeof client.v2.email.suppression.addresses.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.email.suppression.addresses.put>[0]
            options?: Parameters<typeof client.v2.email.suppression.addresses.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.email.suppression.addresses.put(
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

export function getGetV2EmailTagsResourceArnKey(
  options: Parameters<(typeof client.v2.email)['tags#ResourceArn']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['v2', '/v2/email/tags#ResourceArn', keyArgs] as const
}

export function useGetV2EmailTagsResourceArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.email)['tags#ResourceArn']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.email)['tags#ResourceArn']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v2.email)['tags#ResourceArn']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmailTagsResourceArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.v2.email)['tags#ResourceArn']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.email['tags#ResourceArn'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetV2EmailTagsResourceArn<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.email)['tags#ResourceArn']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.email)['tags#ResourceArn']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.v2.email)['tags#ResourceArn']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetV2EmailTagsResourceArnKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.v2.email)['tags#ResourceArn']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.v2.email['tags#ResourceArn'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutV2EmailAccountDedicatedIpsWarmupKey() {
  return ['v2', '/v2/email/account/dedicated-ips/warmup', 'PUT'] as const
}

export function usePutV2EmailAccountDedicatedIpsWarmup<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v2.email.account)['dedicated-ips']['warmup']['put']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.email.account)['dedicated-ips']['warmup']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2.email.account)['dedicated-ips']['warmup']['put']>[0]
      options?: Parameters<(typeof client.v2.email.account)['dedicated-ips']['warmup']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2EmailAccountDedicatedIpsWarmupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2.email.account)['dedicated-ips']['warmup']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2.email.account)['dedicated-ips']['warmup']['put']>[0]
        options?: Parameters<(typeof client.v2.email.account)['dedicated-ips']['warmup']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2.email.account)['dedicated-ips']['warmup']['put']>[0]
            options?: Parameters<
              (typeof client.v2.email.account)['dedicated-ips']['warmup']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.email.account['dedicated-ips'].warmup.put(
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

export function getPostV2EmailAccountDetailsKey() {
  return ['v2', '/v2/email/account/details', 'POST'] as const
}

export function usePostV2EmailAccountDetails<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.email.account.details.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.email.account.details.post>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.email.account.details.post>[0]
      options?: Parameters<typeof client.v2.email.account.details.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EmailAccountDetailsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.email.account.details.post>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.email.account.details.post>[0]
        options?: Parameters<typeof client.v2.email.account.details.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.email.account.details.post>[0]
            options?: Parameters<typeof client.v2.email.account.details.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.email.account.details.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV2EmailAccountSendingKey() {
  return ['v2', '/v2/email/account/sending', 'PUT'] as const
}

export function usePutV2EmailAccountSending<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.email.account.sending.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.email.account.sending.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.email.account.sending.put>[0]
      options?: Parameters<typeof client.v2.email.account.sending.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2EmailAccountSendingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.email.account.sending.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.email.account.sending.put>[0]
        options?: Parameters<typeof client.v2.email.account.sending.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.email.account.sending.put>[0]
            options?: Parameters<typeof client.v2.email.account.sending.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.email.account.sending.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV2EmailAccountSuppressionKey() {
  return ['v2', '/v2/email/account/suppression', 'PUT'] as const
}

export function usePutV2EmailAccountSuppression<
  TError = Exclude<
    Awaited<ReturnType<typeof client.v2.email.account.suppression.put>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<typeof client.v2.email.account.suppression.put>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.email.account.suppression.put>[0]
      options?: Parameters<typeof client.v2.email.account.suppression.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2EmailAccountSuppressionKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<typeof client.v2.email.account.suppression.put>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.email.account.suppression.put>[0]
        options?: Parameters<typeof client.v2.email.account.suppression.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.email.account.suppression.put>[0]
            options?: Parameters<typeof client.v2.email.account.suppression.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.email.account.suppression.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV2EmailAccountVdmKey() {
  return ['v2', '/v2/email/account/vdm', 'PUT'] as const
}

export function usePutV2EmailAccountVdm<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.email.account.vdm.put>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.email.account.vdm.put>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.email.account.vdm.put>[0]
      options?: Parameters<typeof client.v2.email.account.vdm.put>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2EmailAccountVdmKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.email.account.vdm.put>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.email.account.vdm.put>[0]
        options?: Parameters<typeof client.v2.email.account.vdm.put>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.email.account.vdm.put>[0]
            options?: Parameters<typeof client.v2.email.account.vdm.put>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.email.account.vdm.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV2EmailConfigurationSetsConfigurationSetNameDeliveryOptionsKey() {
  return [
    'v2',
    '/v2/email/configuration-sets/{ConfigurationSetName}/delivery-options',
    'PUT',
  ] as const
}

export function usePutV2EmailConfigurationSetsConfigurationSetNameDeliveryOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.email)['configuration-sets']>['delivery-options']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['configuration-sets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2.email)['configuration-sets']>['delivery-options']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v2.email)['configuration-sets']>['delivery-options']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2.email)['configuration-sets']>['delivery-options']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2EmailConfigurationSetsConfigurationSetNameDeliveryOptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2.email)['configuration-sets']>['delivery-options']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v2.email)['configuration-sets']>['delivery-options']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2.email)['configuration-sets']>['delivery-options']['put']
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
              ReturnType<(typeof client.v2.email)['configuration-sets']>['delivery-options']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v2.email)['configuration-sets']>['delivery-options']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.email['configuration-sets'](params)[
          'delivery-options'
        ].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV2EmailConfigurationSetsConfigurationSetNameReputationOptionsKey() {
  return [
    'v2',
    '/v2/email/configuration-sets/{ConfigurationSetName}/reputation-options',
    'PUT',
  ] as const
}

export function usePutV2EmailConfigurationSetsConfigurationSetNameReputationOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.email)['configuration-sets']>['reputation-options']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['configuration-sets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2.email)['configuration-sets']>['reputation-options']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v2.email)['configuration-sets']>['reputation-options']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2.email)['configuration-sets']>['reputation-options']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutV2EmailConfigurationSetsConfigurationSetNameReputationOptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2.email)['configuration-sets']>['reputation-options']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v2.email)['configuration-sets']>['reputation-options']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2.email)['configuration-sets']>['reputation-options']['put']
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
                (typeof client.v2.email)['configuration-sets']
              >['reputation-options']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.v2.email)['configuration-sets']
              >['reputation-options']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.email['configuration-sets'](params)[
          'reputation-options'
        ].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV2EmailConfigurationSetsConfigurationSetNameSendingKey() {
  return ['v2', '/v2/email/configuration-sets/{ConfigurationSetName}/sending', 'PUT'] as const
}

export function usePutV2EmailConfigurationSetsConfigurationSetNameSending<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.email)['configuration-sets']>['sending']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['configuration-sets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2.email)['configuration-sets']>['sending']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v2.email)['configuration-sets']>['sending']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2.email)['configuration-sets']>['sending']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2EmailConfigurationSetsConfigurationSetNameSendingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2.email)['configuration-sets']>['sending']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v2.email)['configuration-sets']>['sending']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2.email)['configuration-sets']>['sending']['put']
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
              ReturnType<(typeof client.v2.email)['configuration-sets']>['sending']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v2.email)['configuration-sets']>['sending']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.email['configuration-sets'](params).sending.put(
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

export function getPutV2EmailConfigurationSetsConfigurationSetNameSuppressionOptionsKey() {
  return [
    'v2',
    '/v2/email/configuration-sets/{ConfigurationSetName}/suppression-options',
    'PUT',
  ] as const
}

export function usePutV2EmailConfigurationSetsConfigurationSetNameSuppressionOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.email)['configuration-sets']>['suppression-options']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['configuration-sets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2.email)['configuration-sets']>['suppression-options']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v2.email)['configuration-sets']>['suppression-options']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2.email)['configuration-sets']>['suppression-options']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey =
    customKey ?? getPutV2EmailConfigurationSetsConfigurationSetNameSuppressionOptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2.email)['configuration-sets']>['suppression-options']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v2.email)['configuration-sets']>['suppression-options']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2.email)['configuration-sets']>['suppression-options']['put']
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
                (typeof client.v2.email)['configuration-sets']
              >['suppression-options']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                (typeof client.v2.email)['configuration-sets']
              >['suppression-options']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.email['configuration-sets'](params)[
          'suppression-options'
        ].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV2EmailConfigurationSetsConfigurationSetNameTrackingOptionsKey() {
  return [
    'v2',
    '/v2/email/configuration-sets/{ConfigurationSetName}/tracking-options',
    'PUT',
  ] as const
}

export function usePutV2EmailConfigurationSetsConfigurationSetNameTrackingOptions<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<(typeof client.v2.email)['configuration-sets']>['tracking-options']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['configuration-sets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2.email)['configuration-sets']>['tracking-options']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v2.email)['configuration-sets']>['tracking-options']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2.email)['configuration-sets']>['tracking-options']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2EmailConfigurationSetsConfigurationSetNameTrackingOptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2.email)['configuration-sets']>['tracking-options']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v2.email)['configuration-sets']>['tracking-options']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2.email)['configuration-sets']>['tracking-options']['put']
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
              ReturnType<(typeof client.v2.email)['configuration-sets']>['tracking-options']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v2.email)['configuration-sets']>['tracking-options']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.email['configuration-sets'](params)[
          'tracking-options'
        ].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV2EmailConfigurationSetsConfigurationSetNameVdmOptionsKey() {
  return ['v2', '/v2/email/configuration-sets/{ConfigurationSetName}/vdm-options', 'PUT'] as const
}

export function usePutV2EmailConfigurationSetsConfigurationSetNameVdmOptions<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.email)['configuration-sets']>['vdm-options']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['configuration-sets']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2.email)['configuration-sets']>['vdm-options']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v2.email)['configuration-sets']>['vdm-options']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2.email)['configuration-sets']>['vdm-options']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2EmailConfigurationSetsConfigurationSetNameVdmOptionsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<(typeof client.v2.email)['configuration-sets']>['vdm-options']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v2.email)['configuration-sets']>['vdm-options']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2.email)['configuration-sets']>['vdm-options']['put']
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
              ReturnType<(typeof client.v2.email)['configuration-sets']>['vdm-options']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v2.email)['configuration-sets']>['vdm-options']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.email['configuration-sets'](params)[
          'vdm-options'
        ].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV2EmailDedicatedIpsIPPoolKey() {
  return ['v2', '/v2/email/dedicated-ips/{IP}/pool', 'PUT'] as const
}

export function usePutV2EmailDedicatedIpsIPPool<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.email)['dedicated-ips']>['pool']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['dedicated-ips']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.email)['dedicated-ips']>['pool']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2.email)['dedicated-ips']>['pool']['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client.v2.email)['dedicated-ips']>['pool']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2EmailDedicatedIpsIPPoolKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.email)['dedicated-ips']>['pool']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2.email)['dedicated-ips']>['pool']['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client.v2.email)['dedicated-ips']>['pool']['put']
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
              ReturnType<(typeof client.v2.email)['dedicated-ips']>['pool']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v2.email)['dedicated-ips']>['pool']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.email['dedicated-ips'](params).pool.put(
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

export function getPutV2EmailDedicatedIpPoolsPoolNameScalingKey() {
  return ['v2', '/v2/email/dedicated-ip-pools/{PoolName}/scaling', 'PUT'] as const
}

export function usePutV2EmailDedicatedIpPoolsPoolNameScaling<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.email)['dedicated-ip-pools']>['scaling']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['dedicated-ip-pools']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2.email)['dedicated-ip-pools']>['scaling']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v2.email)['dedicated-ip-pools']>['scaling']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2.email)['dedicated-ip-pools']>['scaling']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2EmailDedicatedIpPoolsPoolNameScalingKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<(typeof client.v2.email)['dedicated-ip-pools']>['scaling']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<(typeof client.v2.email)['dedicated-ip-pools']>['scaling']['put']
        >[0]
        options?: Parameters<
          ReturnType<(typeof client.v2.email)['dedicated-ip-pools']>['scaling']['put']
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
              ReturnType<(typeof client.v2.email)['dedicated-ip-pools']>['scaling']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v2.email)['dedicated-ip-pools']>['scaling']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.email['dedicated-ip-pools'](params).scaling.put(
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

export function getPutV2EmailDedicatedIpsIPWarmupKey() {
  return ['v2', '/v2/email/dedicated-ips/{IP}/warmup', 'PUT'] as const
}

export function usePutV2EmailDedicatedIpsIPWarmup<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<(typeof client.v2.email)['dedicated-ips']>['warmup']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<(typeof client.v2.email)['dedicated-ips']>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.email)['dedicated-ips']>['warmup']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2.email)['dedicated-ips']>['warmup']['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client.v2.email)['dedicated-ips']>['warmup']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2EmailDedicatedIpsIPWarmupKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<(typeof client.v2.email)['dedicated-ips']>['warmup']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<(typeof client.v2.email)['dedicated-ips']>['warmup']['put']>[0]
        options?: Parameters<
          ReturnType<(typeof client.v2.email)['dedicated-ips']>['warmup']['put']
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
              ReturnType<(typeof client.v2.email)['dedicated-ips']>['warmup']['put']
            >[0]
            options?: Parameters<
              ReturnType<(typeof client.v2.email)['dedicated-ips']>['warmup']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.email['dedicated-ips'](params).warmup.put(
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

export function getPutV2EmailIdentitiesEmailIdentityConfigurationSetKey() {
  return ['v2', '/v2/email/identities/{EmailIdentity}/configuration-set', 'PUT'] as const
}

export function usePutV2EmailIdentitiesEmailIdentityConfigurationSet<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v2.email.identities>['configuration-set']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.email.identities>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.email.identities>['configuration-set']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.email.identities>['configuration-set']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.email.identities>['configuration-set']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2EmailIdentitiesEmailIdentityConfigurationSetKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v2.email.identities>['configuration-set']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.v2.email.identities>['configuration-set']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.v2.email.identities>['configuration-set']['put']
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
              ReturnType<typeof client.v2.email.identities>['configuration-set']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v2.email.identities>['configuration-set']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.email
          .identities(params)
          ['configuration-set'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV2EmailIdentitiesEmailIdentityDkimKey() {
  return ['v2', '/v2/email/identities/{EmailIdentity}/dkim', 'PUT'] as const
}

export function usePutV2EmailIdentitiesEmailIdentityDkim<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.email.identities>['dkim']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.email.identities>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.email.identities>['dkim']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.email.identities>['dkim']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.email.identities>['dkim']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2EmailIdentitiesEmailIdentityDkimKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.email.identities>['dkim']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.email.identities>['dkim']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.email.identities>['dkim']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.email.identities>['dkim']['put']>[0]
            options?: Parameters<ReturnType<typeof client.v2.email.identities>['dkim']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.email
          .identities(params)
          .dkim.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV1EmailIdentitiesEmailIdentityDkimSigningKey() {
  return ['v1', '/v1/email/identities/{EmailIdentity}/dkim/signing', 'PUT'] as const
}

export function usePutV1EmailIdentitiesEmailIdentityDkimSigning<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.v1.email.identities>['dkim']['signing']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.v1.email.identities>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.email.identities>['dkim']['signing']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.email.identities>['dkim']['signing']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.email.identities>['dkim']['signing']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV1EmailIdentitiesEmailIdentityDkimSigningKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.v1.email.identities>['dkim']['signing']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v1.email.identities>['dkim']['signing']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.v1.email.identities>['dkim']['signing']['put']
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
              ReturnType<typeof client.v1.email.identities>['dkim']['signing']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.v1.email.identities>['dkim']['signing']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v1.email
          .identities(params)
          .dkim.signing.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV2EmailIdentitiesEmailIdentityFeedbackKey() {
  return ['v2', '/v2/email/identities/{EmailIdentity}/feedback', 'PUT'] as const
}

export function usePutV2EmailIdentitiesEmailIdentityFeedback<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.email.identities>['feedback']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.email.identities>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.email.identities>['feedback']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.email.identities>['feedback']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.email.identities>['feedback']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2EmailIdentitiesEmailIdentityFeedbackKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.email.identities>['feedback']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.email.identities>['feedback']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.email.identities>['feedback']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.email.identities>['feedback']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2.email.identities>['feedback']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.email
          .identities(params)
          .feedback.put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutV2EmailIdentitiesEmailIdentityMailFromKey() {
  return ['v2', '/v2/email/identities/{EmailIdentity}/mail-from', 'PUT'] as const
}

export function usePutV2EmailIdentitiesEmailIdentityMailFrom<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.email.identities>['mail-from']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.email.identities>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.email.identities>['mail-from']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.email.identities>['mail-from']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.email.identities>['mail-from']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutV2EmailIdentitiesEmailIdentityMailFromKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.email.identities>['mail-from']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.email.identities>['mail-from']['put']>[0]
        options?: Parameters<ReturnType<typeof client.v2.email.identities>['mail-from']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.email.identities>['mail-from']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.v2.email.identities>['mail-from']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.email
          .identities(params)
          ['mail-from'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2EmailOutboundBulkEmailsKey() {
  return ['v2', '/v2/email/outbound-bulk-emails', 'POST'] as const
}

export function usePostV2EmailOutboundBulkEmails<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.email)['outbound-bulk-emails']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.email)['outbound-bulk-emails']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2.email)['outbound-bulk-emails']['post']>[0]
      options?: Parameters<(typeof client.v2.email)['outbound-bulk-emails']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EmailOutboundBulkEmailsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2.email)['outbound-bulk-emails']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2.email)['outbound-bulk-emails']['post']>[0]
        options?: Parameters<(typeof client.v2.email)['outbound-bulk-emails']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2.email)['outbound-bulk-emails']['post']>[0]
            options?: Parameters<(typeof client.v2.email)['outbound-bulk-emails']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.email['outbound-bulk-emails'].post(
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

export function getPostV2EmailOutboundCustomVerificationEmailsKey() {
  return ['v2', '/v2/email/outbound-custom-verification-emails', 'POST'] as const
}

export function usePostV2EmailOutboundCustomVerificationEmails<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.v2.email)['outbound-custom-verification-emails']['post']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.email)['outbound-custom-verification-emails']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2.email)['outbound-custom-verification-emails']['post']>[0]
      options?: Parameters<
        (typeof client.v2.email)['outbound-custom-verification-emails']['post']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EmailOutboundCustomVerificationEmailsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.v2.email)['outbound-custom-verification-emails']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2.email)['outbound-custom-verification-emails']['post']>[0]
        options?: Parameters<
          (typeof client.v2.email)['outbound-custom-verification-emails']['post']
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
              (typeof client.v2.email)['outbound-custom-verification-emails']['post']
            >[0]
            options?: Parameters<
              (typeof client.v2.email)['outbound-custom-verification-emails']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.email['outbound-custom-verification-emails'].post(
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

export function getPostV2EmailOutboundEmailsKey() {
  return ['v2', '/v2/email/outbound-emails', 'POST'] as const
}

export function usePostV2EmailOutboundEmails<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.email)['outbound-emails']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.email)['outbound-emails']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.v2.email)['outbound-emails']['post']>[0]
      options?: Parameters<(typeof client.v2.email)['outbound-emails']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EmailOutboundEmailsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2.email)['outbound-emails']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.v2.email)['outbound-emails']['post']>[0]
        options?: Parameters<(typeof client.v2.email)['outbound-emails']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.v2.email)['outbound-emails']['post']>[0]
            options?: Parameters<(typeof client.v2.email)['outbound-emails']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.email['outbound-emails'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2EmailTagsKey() {
  return ['v2', '/v2/email/tags', 'POST'] as const
}

export function usePostV2EmailTags<
  TError = Exclude<Awaited<ReturnType<typeof client.v2.email.tags.post>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<Awaited<ReturnType<typeof client.v2.email.tags.post>>, { error: null }>['data'],
    TError,
    Key,
    {
      body: Parameters<typeof client.v2.email.tags.post>[0]
      options?: Parameters<typeof client.v2.email.tags.post>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EmailTagsKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<Awaited<ReturnType<typeof client.v2.email.tags.post>>, { error: null }>['data'],
      TError,
      Key,
      {
        body: Parameters<typeof client.v2.email.tags.post>[0]
        options?: Parameters<typeof client.v2.email.tags.post>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<typeof client.v2.email.tags.post>[0]
            options?: Parameters<typeof client.v2.email.tags.post>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.email.tags.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostV2EmailTemplatesTemplateNameRenderKey() {
  return ['v2', '/v2/email/templates/{TemplateName}/render', 'POST'] as const
}

export function usePostV2EmailTemplatesTemplateNameRender<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.v2.email.templates>['render']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.v2.email.templates>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.email.templates>['render']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.email.templates>['render']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.email.templates>['render']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostV2EmailTemplatesTemplateNameRenderKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.v2.email.templates>['render']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.v2.email.templates>['render']['post']>[0]
        options?: Parameters<ReturnType<typeof client.v2.email.templates>['render']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.v2.email.templates>['render']['post']>[0]
            options?: Parameters<ReturnType<typeof client.v2.email.templates>['render']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.email
          .templates(params)
          .render.post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteV2EmailTagsResourceArnTagKeysKey() {
  return ['v2', '/v2/email/tags#ResourceArn&TagKeys', 'DELETE'] as const
}

export function useDeleteV2EmailTagsResourceArnTagKeys<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.v2.email)['tags#ResourceArn&TagKeys']['delete']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.v2.email)['tags#ResourceArn&TagKeys']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body?: Parameters<(typeof client.v2.email)['tags#ResourceArn&TagKeys']['delete']>[0]
      options: Parameters<(typeof client.v2.email)['tags#ResourceArn&TagKeys']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteV2EmailTagsResourceArnTagKeysKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.v2.email)['tags#ResourceArn&TagKeys']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body?: Parameters<(typeof client.v2.email)['tags#ResourceArn&TagKeys']['delete']>[0]
        options: Parameters<(typeof client.v2.email)['tags#ResourceArn&TagKeys']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body?: Parameters<(typeof client.v2.email)['tags#ResourceArn&TagKeys']['delete']>[0]
            options: Parameters<(typeof client.v2.email)['tags#ResourceArn&TagKeys']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.v2.email['tags#ResourceArn&TagKeys'].delete(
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
