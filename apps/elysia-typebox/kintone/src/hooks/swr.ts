import useSWR from 'swr'
import useSWRImmutable from 'swr/immutable'
import type { Key, SWRConfiguration } from 'swr'
import useSWRMutation from 'swr/mutation'
import type { SWRMutationConfiguration } from 'swr/mutation'
import { client } from '../lib'

export function getKKey() {
  return ['k'] as const
}

export function getGetKGuestGuestSpaceIdV1AppJsonKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['app.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/app.json', params, keyArgs] as const
}

export function useGetKGuestGuestSpaceIdV1AppJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app.json']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['app.json']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1AppJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.guest(params).v1['app.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKGuestGuestSpaceIdV1AppJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app.json']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['app.json']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1AppJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.guest(params).v1['app.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKGuestGuestSpaceIdV1AppAclJsonKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['acl.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/app/acl.json', params, keyArgs] as const
}

export function useGetKGuestGuestSpaceIdV1AppAclJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['acl.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['acl.json']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['acl.json']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1AppAclJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['acl.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.guest(params).v1.app['acl.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKGuestGuestSpaceIdV1AppAclJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['acl.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['acl.json']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['acl.json']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1AppAclJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['acl.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.guest(params).v1.app['acl.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKGuestGuestSpaceIdV1AppAclJsonKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/app/acl.json', 'PUT'] as const
}

export function usePutKGuestGuestSpaceIdV1AppAclJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['acl.json']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['acl.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['acl.json']['put']>[0]
        options?: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['acl.json']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKGuestGuestSpaceIdV1AppAclJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['acl.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['acl.json']['put']>[0]
        options?: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['acl.json']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['acl.json']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.k.guest>['v1']['app']['acl.json']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.k
          .guest(params)
          .v1.app['acl.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKGuestGuestSpaceIdV1AppActionsJsonKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['actions.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/app/actions.json', params, keyArgs] as const
}

export function useGetKGuestGuestSpaceIdV1AppActionsJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['actions.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['actions.json']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['actions.json']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1AppActionsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['actions.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.app['actions.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKGuestGuestSpaceIdV1AppActionsJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['actions.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['actions.json']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['actions.json']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1AppActionsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['actions.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.app['actions.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKGuestGuestSpaceIdV1AppAdminNotesJsonKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['adminNotes.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/app/adminNotes.json', params, keyArgs] as const
}

export function useGetKGuestGuestSpaceIdV1AppAdminNotesJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['adminNotes.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['adminNotes.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['adminNotes.json']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1AppAdminNotesJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['adminNotes.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.app['adminNotes.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKGuestGuestSpaceIdV1AppAdminNotesJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['adminNotes.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['adminNotes.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['adminNotes.json']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1AppAdminNotesJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['adminNotes.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.app['adminNotes.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKGuestGuestSpaceIdV1AppCustomizeJsonKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['customize.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/app/customize.json', params, keyArgs] as const
}

export function useGetKGuestGuestSpaceIdV1AppCustomizeJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['customize.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['customize.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['customize.json']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1AppCustomizeJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['customize.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.app['customize.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKGuestGuestSpaceIdV1AppCustomizeJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['customize.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['customize.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['customize.json']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1AppCustomizeJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['customize.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.app['customize.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKGuestGuestSpaceIdV1AppFormFieldsJsonKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<typeof client.k.guest>['v1']['app']['form']['fields.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/app/form/fields.json', params, keyArgs] as const
}

export function useGetKGuestGuestSpaceIdV1AppFormFieldsJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['form']['fields.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['form']['fields.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['app']['form']['fields.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1AppFormFieldsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['form']['fields.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.app.form['fields.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKGuestGuestSpaceIdV1AppFormFieldsJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['form']['fields.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['form']['fields.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['app']['form']['fields.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1AppFormFieldsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['form']['fields.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.app.form['fields.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKGuestGuestSpaceIdV1AppFormLayoutJsonKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<typeof client.k.guest>['v1']['app']['form']['layout.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/app/form/layout.json', params, keyArgs] as const
}

export function useGetKGuestGuestSpaceIdV1AppFormLayoutJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['form']['layout.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['form']['layout.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['app']['form']['layout.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1AppFormLayoutJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['form']['layout.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.app.form['layout.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKGuestGuestSpaceIdV1AppFormLayoutJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['form']['layout.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['form']['layout.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['app']['form']['layout.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1AppFormLayoutJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['form']['layout.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.app.form['layout.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostKGuestGuestSpaceIdV1AppMoveJsonKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/app/move.json', 'POST'] as const
}

export function usePostKGuestGuestSpaceIdV1AppMoveJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['move.json']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['move.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['move.json']['post']>[0]
        options?: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['move.json']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKGuestGuestSpaceIdV1AppMoveJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['move.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['move.json']['post']>[0]
        options?: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['move.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['move.json']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.k.guest>['v1']['app']['move.json']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.k
          .guest(params)
          .v1.app['move.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKGuestGuestSpaceIdV1AppNotificationsGeneralJsonKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<typeof client.k.guest>['v1']['app']['notifications']['general.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'k',
    '/k/guest/{guestSpaceId}/v1/app/notifications/general.json',
    params,
    keyArgs,
  ] as const
}

export function useGetKGuestGuestSpaceIdV1AppNotificationsGeneralJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['app']['notifications']['general.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['app']['notifications']['general.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['app']['notifications']['general.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1AppNotificationsGeneralJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['app']['notifications']['general.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.app.notifications['general.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKGuestGuestSpaceIdV1AppNotificationsGeneralJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['app']['notifications']['general.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['app']['notifications']['general.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['app']['notifications']['general.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1AppNotificationsGeneralJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['app']['notifications']['general.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.app.notifications['general.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKGuestGuestSpaceIdV1AppNotificationsPerRecordJsonKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<typeof client.k.guest>['v1']['app']['notifications']['perRecord.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'k',
    '/k/guest/{guestSpaceId}/v1/app/notifications/perRecord.json',
    params,
    keyArgs,
  ] as const
}

export function useGetKGuestGuestSpaceIdV1AppNotificationsPerRecordJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['app']['notifications']['perRecord.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['app']['notifications']['perRecord.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['app']['notifications']['perRecord.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1AppNotificationsPerRecordJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['app']['notifications']['perRecord.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.app.notifications['perRecord.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKGuestGuestSpaceIdV1AppNotificationsPerRecordJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['app']['notifications']['perRecord.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['app']['notifications']['perRecord.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['app']['notifications']['perRecord.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1AppNotificationsPerRecordJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['app']['notifications']['perRecord.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.app.notifications['perRecord.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKGuestGuestSpaceIdV1AppNotificationsReminderJsonKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<typeof client.k.guest>['v1']['app']['notifications']['reminder.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'k',
    '/k/guest/{guestSpaceId}/v1/app/notifications/reminder.json',
    params,
    keyArgs,
  ] as const
}

export function useGetKGuestGuestSpaceIdV1AppNotificationsReminderJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['app']['notifications']['reminder.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['app']['notifications']['reminder.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['app']['notifications']['reminder.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1AppNotificationsReminderJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['app']['notifications']['reminder.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.app.notifications['reminder.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKGuestGuestSpaceIdV1AppNotificationsReminderJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['app']['notifications']['reminder.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['app']['notifications']['reminder.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['app']['notifications']['reminder.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1AppNotificationsReminderJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['app']['notifications']['reminder.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.app.notifications['reminder.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKGuestGuestSpaceIdV1AppPluginsJsonKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['plugins.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/app/plugins.json', params, keyArgs] as const
}

export function useGetKGuestGuestSpaceIdV1AppPluginsJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['plugins.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['plugins.json']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['plugins.json']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1AppPluginsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['plugins.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.app['plugins.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKGuestGuestSpaceIdV1AppPluginsJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['plugins.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['plugins.json']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['plugins.json']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1AppPluginsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['plugins.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.app['plugins.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKGuestGuestSpaceIdV1AppReportsJsonKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['reports.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/app/reports.json', params, keyArgs] as const
}

export function useGetKGuestGuestSpaceIdV1AppReportsJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['reports.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['reports.json']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['reports.json']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1AppReportsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['reports.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.app['reports.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKGuestGuestSpaceIdV1AppReportsJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['reports.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['reports.json']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['reports.json']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1AppReportsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['reports.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.app['reports.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKGuestGuestSpaceIdV1AppSettingsJsonKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['settings.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/app/settings.json', params, keyArgs] as const
}

export function useGetKGuestGuestSpaceIdV1AppSettingsJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['settings.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['settings.json']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['settings.json']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1AppSettingsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['settings.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.app['settings.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKGuestGuestSpaceIdV1AppSettingsJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['settings.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['settings.json']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['settings.json']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1AppSettingsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['settings.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.app['settings.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKGuestGuestSpaceIdV1AppStatusJsonKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['status.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/app/status.json', params, keyArgs] as const
}

export function useGetKGuestGuestSpaceIdV1AppStatusJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['status.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['status.json']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['status.json']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1AppStatusJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['status.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.app['status.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKGuestGuestSpaceIdV1AppStatusJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['status.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['status.json']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['status.json']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1AppStatusJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['status.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.app['status.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKGuestGuestSpaceIdV1AppViewsJsonKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['views.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/app/views.json', params, keyArgs] as const
}

export function useGetKGuestGuestSpaceIdV1AppViewsJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['views.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['views.json']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['views.json']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1AppViewsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['views.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.guest(params).v1.app['views.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKGuestGuestSpaceIdV1AppViewsJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['views.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['views.json']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['app']['views.json']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1AppViewsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['app']['views.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.guest(params).v1.app['views.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKGuestGuestSpaceIdV1AppsJsonKey(
  params: Parameters<typeof client.k.guest>[0],
  options?: Parameters<ReturnType<typeof client.k.guest>['v1']['apps.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/apps.json', params, keyArgs] as const
}

export function useGetKGuestGuestSpaceIdV1AppsJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['apps.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['apps.json']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.k.guest>['v1']['apps.json']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1AppsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['apps.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.guest(params).v1['apps.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKGuestGuestSpaceIdV1AppsJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['apps.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['apps.json']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.k.guest>['v1']['apps.json']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1AppsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['apps.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.guest(params).v1['apps.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKGuestGuestSpaceIdV1AppsStatisticsJsonKey(
  params: Parameters<typeof client.k.guest>[0],
  options?: Parameters<
    ReturnType<typeof client.k.guest>['v1']['apps']['statistics.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/apps/statistics.json', params, keyArgs] as const
}

export function useGetKGuestGuestSpaceIdV1AppsStatisticsJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['apps']['statistics.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['apps']['statistics.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.k.guest>['v1']['apps']['statistics.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1AppsStatisticsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['apps']['statistics.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.apps['statistics.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKGuestGuestSpaceIdV1AppsStatisticsJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['apps']['statistics.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['apps']['statistics.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.k.guest>['v1']['apps']['statistics.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1AppsStatisticsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['apps']['statistics.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.apps['statistics.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostKGuestGuestSpaceIdV1BulkRequestJsonKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/bulkRequest.json', 'POST'] as const
}

export function usePostKGuestGuestSpaceIdV1BulkRequestJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['bulkRequest.json']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['bulkRequest.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.k.guest>['v1']['bulkRequest.json']['post']>[0]
        options?: Parameters<ReturnType<typeof client.k.guest>['v1']['bulkRequest.json']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKGuestGuestSpaceIdV1BulkRequestJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['bulkRequest.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.k.guest>['v1']['bulkRequest.json']['post']>[0]
        options?: Parameters<ReturnType<typeof client.k.guest>['v1']['bulkRequest.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.k.guest>['v1']['bulkRequest.json']['post']>[0]
            options?: Parameters<
              ReturnType<typeof client.k.guest>['v1']['bulkRequest.json']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.k
          .guest(params)
          .v1['bulkRequest.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKGuestGuestSpaceIdV1FieldAclJsonKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['field']['acl.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/field/acl.json', params, keyArgs] as const
}

export function useGetKGuestGuestSpaceIdV1FieldAclJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['field']['acl.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['field']['acl.json']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['field']['acl.json']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1FieldAclJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['field']['acl.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.guest(params).v1.field['acl.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKGuestGuestSpaceIdV1FieldAclJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['field']['acl.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['field']['acl.json']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['field']['acl.json']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1FieldAclJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['field']['acl.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.guest(params).v1.field['acl.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKGuestGuestSpaceIdV1FieldAclJsonKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/field/acl.json', 'PUT'] as const
}

export function usePutKGuestGuestSpaceIdV1FieldAclJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['field']['acl.json']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['field']['acl.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.k.guest>['v1']['field']['acl.json']['put']>[0]
        options?: Parameters<ReturnType<typeof client.k.guest>['v1']['field']['acl.json']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKGuestGuestSpaceIdV1FieldAclJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['field']['acl.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.k.guest>['v1']['field']['acl.json']['put']>[0]
        options?: Parameters<ReturnType<typeof client.k.guest>['v1']['field']['acl.json']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.k.guest>['v1']['field']['acl.json']['put']>[0]
            options?: Parameters<
              ReturnType<typeof client.k.guest>['v1']['field']['acl.json']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.k
          .guest(params)
          .v1.field['acl.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKGuestGuestSpaceIdV1FileJsonKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['file.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/file.json', params, keyArgs] as const
}

export function useGetKGuestGuestSpaceIdV1FileJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['file.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['file.json']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['file.json']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1FileJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['file.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.guest(params).v1['file.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKGuestGuestSpaceIdV1FileJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['file.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['file.json']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['file.json']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1FileJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['file.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.guest(params).v1['file.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostKGuestGuestSpaceIdV1FileJsonKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/file.json', 'POST'] as const
}

export function usePostKGuestGuestSpaceIdV1FileJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['file.json']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['file.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.k.guest>['v1']['file.json']['post']>[0]
        options?: Parameters<ReturnType<typeof client.k.guest>['v1']['file.json']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKGuestGuestSpaceIdV1FileJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['file.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.k.guest>['v1']['file.json']['post']>[0]
        options?: Parameters<ReturnType<typeof client.k.guest>['v1']['file.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.k.guest>['v1']['file.json']['post']>[0]
            options?: Parameters<ReturnType<typeof client.k.guest>['v1']['file.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k
          .guest(params)
          .v1['file.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKGuestGuestSpaceIdV1FormJsonKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['form.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/form.json', params, keyArgs] as const
}

export function useGetKGuestGuestSpaceIdV1FormJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['form.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['form.json']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['form.json']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1FormJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['form.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.guest(params).v1['form.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKGuestGuestSpaceIdV1FormJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['form.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['form.json']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['form.json']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1FormJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['form.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.guest(params).v1['form.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostKGuestGuestSpaceIdV1GuestsJsonKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/guests.json', 'POST'] as const
}

export function usePostKGuestGuestSpaceIdV1GuestsJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['guests.json']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['guests.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.k.guest>['v1']['guests.json']['post']>[0]
        options?: Parameters<ReturnType<typeof client.k.guest>['v1']['guests.json']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKGuestGuestSpaceIdV1GuestsJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['guests.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.k.guest>['v1']['guests.json']['post']>[0]
        options?: Parameters<ReturnType<typeof client.k.guest>['v1']['guests.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.k.guest>['v1']['guests.json']['post']>[0]
            options?: Parameters<ReturnType<typeof client.k.guest>['v1']['guests.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k
          .guest(params)
          .v1['guests.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteKGuestGuestSpaceIdV1GuestsJsonKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/guests.json', 'DELETE'] as const
}

export function useDeleteKGuestGuestSpaceIdV1GuestsJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['guests.json']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['guests.json']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.k.guest>['v1']['guests.json']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.k.guest>['v1']['guests.json']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteKGuestGuestSpaceIdV1GuestsJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['guests.json']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.k.guest>['v1']['guests.json']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.k.guest>['v1']['guests.json']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.k.guest>['v1']['guests.json']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.k.guest>['v1']['guests.json']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.k
          .guest(params)
          .v1['guests.json'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutKGuestGuestSpaceIdV1PluginJsonKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/plugin.json', 'PUT'] as const
}

export function usePutKGuestGuestSpaceIdV1PluginJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['plugin.json']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['plugin.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.k.guest>['v1']['plugin.json']['put']>[0]
        options?: Parameters<ReturnType<typeof client.k.guest>['v1']['plugin.json']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKGuestGuestSpaceIdV1PluginJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['plugin.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.k.guest>['v1']['plugin.json']['put']>[0]
        options?: Parameters<ReturnType<typeof client.k.guest>['v1']['plugin.json']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.k.guest>['v1']['plugin.json']['put']>[0]
            options?: Parameters<ReturnType<typeof client.k.guest>['v1']['plugin.json']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k
          .guest(params)
          .v1['plugin.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostKGuestGuestSpaceIdV1PluginJsonKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/plugin.json', 'POST'] as const
}

export function usePostKGuestGuestSpaceIdV1PluginJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['plugin.json']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['plugin.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.k.guest>['v1']['plugin.json']['post']>[0]
        options?: Parameters<ReturnType<typeof client.k.guest>['v1']['plugin.json']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKGuestGuestSpaceIdV1PluginJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['plugin.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.k.guest>['v1']['plugin.json']['post']>[0]
        options?: Parameters<ReturnType<typeof client.k.guest>['v1']['plugin.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.k.guest>['v1']['plugin.json']['post']>[0]
            options?: Parameters<ReturnType<typeof client.k.guest>['v1']['plugin.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k
          .guest(params)
          .v1['plugin.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteKGuestGuestSpaceIdV1PluginJsonKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/plugin.json', 'DELETE'] as const
}

export function useDeleteKGuestGuestSpaceIdV1PluginJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['plugin.json']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['plugin.json']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.k.guest>['v1']['plugin.json']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.k.guest>['v1']['plugin.json']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteKGuestGuestSpaceIdV1PluginJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['plugin.json']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.k.guest>['v1']['plugin.json']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.k.guest>['v1']['plugin.json']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.k.guest>['v1']['plugin.json']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.k.guest>['v1']['plugin.json']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.k
          .guest(params)
          .v1['plugin.json'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKGuestGuestSpaceIdV1PluginAppsJsonKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['plugin']['apps.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/plugin/apps.json', params, keyArgs] as const
}

export function useGetKGuestGuestSpaceIdV1PluginAppsJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['plugin']['apps.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['plugin']['apps.json']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['plugin']['apps.json']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1PluginAppsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['plugin']['apps.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.plugin['apps.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKGuestGuestSpaceIdV1PluginAppsJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['plugin']['apps.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['plugin']['apps.json']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['plugin']['apps.json']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1PluginAppsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['plugin']['apps.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.plugin['apps.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKGuestGuestSpaceIdV1PluginsJsonKey(
  params: Parameters<typeof client.k.guest>[0],
  options?: Parameters<ReturnType<typeof client.k.guest>['v1']['plugins.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/plugins.json', params, keyArgs] as const
}

export function useGetKGuestGuestSpaceIdV1PluginsJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['plugins.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['plugins.json']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.k.guest>['v1']['plugins.json']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1PluginsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['plugins.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.guest(params).v1['plugins.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKGuestGuestSpaceIdV1PluginsJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['plugins.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['plugins.json']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<ReturnType<typeof client.k.guest>['v1']['plugins.json']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1PluginsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['plugins.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.guest(params).v1['plugins.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKGuestGuestSpaceIdV1PluginsRequiredJsonKey(
  params: Parameters<typeof client.k.guest>[0],
  options?: Parameters<
    ReturnType<typeof client.k.guest>['v1']['plugins']['required.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/plugins/required.json', params, keyArgs] as const
}

export function useGetKGuestGuestSpaceIdV1PluginsRequiredJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['plugins']['required.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['plugins']['required.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.k.guest>['v1']['plugins']['required.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1PluginsRequiredJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['plugins']['required.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.plugins['required.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKGuestGuestSpaceIdV1PluginsRequiredJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['plugins']['required.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['plugins']['required.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.k.guest>['v1']['plugins']['required.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1PluginsRequiredJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['plugins']['required.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.plugins['required.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostKGuestGuestSpaceIdV1PreviewAppJsonKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/app.json', 'POST'] as const
}

export function usePostKGuestGuestSpaceIdV1PreviewAppJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app.json']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.k.guest>['v1']['preview']['app.json']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['app.json']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKGuestGuestSpaceIdV1PreviewAppJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.k.guest>['v1']['preview']['app.json']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['app.json']['post']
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
              ReturnType<typeof client.k.guest>['v1']['preview']['app.json']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.k.guest>['v1']['preview']['app.json']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.k
          .guest(params)
          .v1.preview['app.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKGuestGuestSpaceIdV1PreviewAppAclJsonKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<typeof client.k.guest>['v1']['preview']['app']['acl.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/app/acl.json', params, keyArgs] as const
}

export function useGetKGuestGuestSpaceIdV1PreviewAppAclJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['acl.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['acl.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['preview']['app']['acl.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1PreviewAppAclJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['acl.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.preview.app['acl.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKGuestGuestSpaceIdV1PreviewAppAclJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['acl.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['acl.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['preview']['app']['acl.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1PreviewAppAclJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['acl.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.preview.app['acl.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKGuestGuestSpaceIdV1PreviewAppAclJsonKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/app/acl.json', 'PUT'] as const
}

export function usePutKGuestGuestSpaceIdV1PreviewAppAclJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['acl.json']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['acl.json']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['acl.json']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['acl.json']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKGuestGuestSpaceIdV1PreviewAppAclJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['acl.json']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['acl.json']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['acl.json']['put']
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
              ReturnType<typeof client.k.guest>['v1']['preview']['app']['acl.json']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.k.guest>['v1']['preview']['app']['acl.json']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.k
          .guest(params)
          .v1.preview.app['acl.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKGuestGuestSpaceIdV1PreviewAppActionsJsonKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<typeof client.k.guest>['v1']['preview']['app']['actions.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/app/actions.json', params, keyArgs] as const
}

export function useGetKGuestGuestSpaceIdV1PreviewAppActionsJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['actions.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['actions.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['preview']['app']['actions.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1PreviewAppActionsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['actions.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.preview.app['actions.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKGuestGuestSpaceIdV1PreviewAppActionsJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['actions.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['actions.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['preview']['app']['actions.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1PreviewAppActionsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['actions.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.preview.app['actions.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKGuestGuestSpaceIdV1PreviewAppActionsJsonKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/app/actions.json', 'PUT'] as const
}

export function usePutKGuestGuestSpaceIdV1PreviewAppActionsJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['actions.json']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['actions.json']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['actions.json']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['actions.json']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKGuestGuestSpaceIdV1PreviewAppActionsJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['actions.json']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['actions.json']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['actions.json']['put']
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
              ReturnType<typeof client.k.guest>['v1']['preview']['app']['actions.json']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.k.guest>['v1']['preview']['app']['actions.json']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.k
          .guest(params)
          .v1.preview.app['actions.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKGuestGuestSpaceIdV1PreviewAppAdminNotesJsonKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<typeof client.k.guest>['v1']['preview']['app']['adminNotes.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/app/adminNotes.json', params, keyArgs] as const
}

export function useGetKGuestGuestSpaceIdV1PreviewAppAdminNotesJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['adminNotes.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['adminNotes.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['preview']['app']['adminNotes.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1PreviewAppAdminNotesJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['adminNotes.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.preview.app['adminNotes.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKGuestGuestSpaceIdV1PreviewAppAdminNotesJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['adminNotes.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['adminNotes.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['preview']['app']['adminNotes.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1PreviewAppAdminNotesJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['adminNotes.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.preview.app['adminNotes.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKGuestGuestSpaceIdV1PreviewAppAdminNotesJsonKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/app/adminNotes.json', 'PUT'] as const
}

export function usePutKGuestGuestSpaceIdV1PreviewAppAdminNotesJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['adminNotes.json']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['adminNotes.json']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['adminNotes.json']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['adminNotes.json']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKGuestGuestSpaceIdV1PreviewAppAdminNotesJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['adminNotes.json']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['adminNotes.json']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['adminNotes.json']['put']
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
              ReturnType<typeof client.k.guest>['v1']['preview']['app']['adminNotes.json']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.k.guest>['v1']['preview']['app']['adminNotes.json']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.k
          .guest(params)
          .v1.preview.app['adminNotes.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKGuestGuestSpaceIdV1PreviewAppCustomizeJsonKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<typeof client.k.guest>['v1']['preview']['app']['customize.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/app/customize.json', params, keyArgs] as const
}

export function useGetKGuestGuestSpaceIdV1PreviewAppCustomizeJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['customize.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['customize.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['preview']['app']['customize.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1PreviewAppCustomizeJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['customize.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.preview.app['customize.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKGuestGuestSpaceIdV1PreviewAppCustomizeJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['customize.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['customize.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['preview']['app']['customize.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1PreviewAppCustomizeJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['customize.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.preview.app['customize.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKGuestGuestSpaceIdV1PreviewAppCustomizeJsonKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/app/customize.json', 'PUT'] as const
}

export function usePutKGuestGuestSpaceIdV1PreviewAppCustomizeJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['customize.json']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['customize.json']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['customize.json']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['customize.json']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKGuestGuestSpaceIdV1PreviewAppCustomizeJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['customize.json']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['customize.json']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['customize.json']['put']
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
              ReturnType<typeof client.k.guest>['v1']['preview']['app']['customize.json']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.k.guest>['v1']['preview']['app']['customize.json']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.k
          .guest(params)
          .v1.preview.app['customize.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKGuestGuestSpaceIdV1PreviewAppDeployJsonKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<typeof client.k.guest>['v1']['preview']['app']['deploy.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/app/deploy.json', params, keyArgs] as const
}

export function useGetKGuestGuestSpaceIdV1PreviewAppDeployJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['deploy.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['deploy.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['preview']['app']['deploy.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1PreviewAppDeployJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['deploy.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.preview.app['deploy.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKGuestGuestSpaceIdV1PreviewAppDeployJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['deploy.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['deploy.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['preview']['app']['deploy.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1PreviewAppDeployJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['deploy.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.preview.app['deploy.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostKGuestGuestSpaceIdV1PreviewAppDeployJsonKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/app/deploy.json', 'POST'] as const
}

export function usePostKGuestGuestSpaceIdV1PreviewAppDeployJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['deploy.json']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['deploy.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['deploy.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['deploy.json']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKGuestGuestSpaceIdV1PreviewAppDeployJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['deploy.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['deploy.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['deploy.json']['post']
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
              ReturnType<typeof client.k.guest>['v1']['preview']['app']['deploy.json']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.k.guest>['v1']['preview']['app']['deploy.json']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.k
          .guest(params)
          .v1.preview.app['deploy.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKGuestGuestSpaceIdV1PreviewAppFormFieldsJsonKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['fields.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/app/form/fields.json', params, keyArgs] as const
}

export function useGetKGuestGuestSpaceIdV1PreviewAppFormFieldsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['fields.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['fields.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['fields.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1PreviewAppFormFieldsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['fields.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.preview.app.form['fields.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKGuestGuestSpaceIdV1PreviewAppFormFieldsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['fields.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['fields.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['fields.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1PreviewAppFormFieldsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['fields.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.preview.app.form['fields.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKGuestGuestSpaceIdV1PreviewAppFormFieldsJsonKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/app/form/fields.json', 'PUT'] as const
}

export function usePutKGuestGuestSpaceIdV1PreviewAppFormFieldsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['fields.json']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['fields.json']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['fields.json']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['fields.json']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKGuestGuestSpaceIdV1PreviewAppFormFieldsJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['fields.json']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['fields.json']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['fields.json']['put']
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
                typeof client.k.guest
              >['v1']['preview']['app']['form']['fields.json']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.k.guest
              >['v1']['preview']['app']['form']['fields.json']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.k
          .guest(params)
          .v1.preview.app.form['fields.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostKGuestGuestSpaceIdV1PreviewAppFormFieldsJsonKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/app/form/fields.json', 'POST'] as const
}

export function usePostKGuestGuestSpaceIdV1PreviewAppFormFieldsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['fields.json']['post']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['fields.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['fields.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['fields.json']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKGuestGuestSpaceIdV1PreviewAppFormFieldsJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['fields.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['fields.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['fields.json']['post']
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
                typeof client.k.guest
              >['v1']['preview']['app']['form']['fields.json']['post']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.k.guest
              >['v1']['preview']['app']['form']['fields.json']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.k
          .guest(params)
          .v1.preview.app.form['fields.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteKGuestGuestSpaceIdV1PreviewAppFormFieldsJsonKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/app/form/fields.json', 'DELETE'] as const
}

export function useDeleteKGuestGuestSpaceIdV1PreviewAppFormFieldsJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['fields.json']['delete']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.k.guest
            >['v1']['preview']['app']['form']['fields.json']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['fields.json']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['fields.json']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteKGuestGuestSpaceIdV1PreviewAppFormFieldsJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.k.guest
            >['v1']['preview']['app']['form']['fields.json']['delete']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['fields.json']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['fields.json']['delete']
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
                typeof client.k.guest
              >['v1']['preview']['app']['form']['fields.json']['delete']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.k.guest
              >['v1']['preview']['app']['form']['fields.json']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.k
          .guest(params)
          .v1.preview.app.form['fields.json'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKGuestGuestSpaceIdV1PreviewAppFormLayoutJsonKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['layout.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/app/form/layout.json', params, keyArgs] as const
}

export function useGetKGuestGuestSpaceIdV1PreviewAppFormLayoutJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['layout.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['layout.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['layout.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1PreviewAppFormLayoutJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['layout.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.preview.app.form['layout.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKGuestGuestSpaceIdV1PreviewAppFormLayoutJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['layout.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['layout.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['layout.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1PreviewAppFormLayoutJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['layout.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.preview.app.form['layout.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKGuestGuestSpaceIdV1PreviewAppFormLayoutJsonKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/app/form/layout.json', 'PUT'] as const
}

export function usePutKGuestGuestSpaceIdV1PreviewAppFormLayoutJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['layout.json']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['layout.json']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['layout.json']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['layout.json']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKGuestGuestSpaceIdV1PreviewAppFormLayoutJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['layout.json']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['layout.json']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['form']['layout.json']['put']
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
                typeof client.k.guest
              >['v1']['preview']['app']['form']['layout.json']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.k.guest
              >['v1']['preview']['app']['form']['layout.json']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.k
          .guest(params)
          .v1.preview.app.form['layout.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKGuestGuestSpaceIdV1PreviewAppNotificationsGeneralJsonKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<
      typeof client.k.guest
    >['v1']['preview']['app']['notifications']['general.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'k',
    '/k/guest/{guestSpaceId}/v1/preview/app/notifications/general.json',
    params,
    keyArgs,
  ] as const
}

export function useGetKGuestGuestSpaceIdV1PreviewAppNotificationsGeneralJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.k.guest
        >['v1']['preview']['app']['notifications']['general.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.k.guest
            >['v1']['preview']['app']['notifications']['general.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        typeof client.k.guest
      >['v1']['preview']['app']['notifications']['general.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1PreviewAppNotificationsGeneralJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.k.guest
            >['v1']['preview']['app']['notifications']['general.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.preview.app.notifications['general.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKGuestGuestSpaceIdV1PreviewAppNotificationsGeneralJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.k.guest
        >['v1']['preview']['app']['notifications']['general.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.k.guest
            >['v1']['preview']['app']['notifications']['general.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        typeof client.k.guest
      >['v1']['preview']['app']['notifications']['general.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1PreviewAppNotificationsGeneralJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.k.guest
            >['v1']['preview']['app']['notifications']['general.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.preview.app.notifications['general.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKGuestGuestSpaceIdV1PreviewAppNotificationsGeneralJsonKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/app/notifications/general.json', 'PUT'] as const
}

export function usePutKGuestGuestSpaceIdV1PreviewAppNotificationsGeneralJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.k.guest
        >['v1']['preview']['app']['notifications']['general.json']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.k.guest
            >['v1']['preview']['app']['notifications']['general.json']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.k.guest
          >['v1']['preview']['app']['notifications']['general.json']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.k.guest
          >['v1']['preview']['app']['notifications']['general.json']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKGuestGuestSpaceIdV1PreviewAppNotificationsGeneralJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.k.guest
            >['v1']['preview']['app']['notifications']['general.json']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.k.guest
          >['v1']['preview']['app']['notifications']['general.json']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.k.guest
          >['v1']['preview']['app']['notifications']['general.json']['put']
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
                typeof client.k.guest
              >['v1']['preview']['app']['notifications']['general.json']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.k.guest
              >['v1']['preview']['app']['notifications']['general.json']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.k
          .guest(params)
          .v1.preview.app.notifications['general.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKGuestGuestSpaceIdV1PreviewAppNotificationsPerRecordJsonKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<
      typeof client.k.guest
    >['v1']['preview']['app']['notifications']['perRecord.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'k',
    '/k/guest/{guestSpaceId}/v1/preview/app/notifications/perRecord.json',
    params,
    keyArgs,
  ] as const
}

export function useGetKGuestGuestSpaceIdV1PreviewAppNotificationsPerRecordJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.k.guest
        >['v1']['preview']['app']['notifications']['perRecord.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.k.guest
            >['v1']['preview']['app']['notifications']['perRecord.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        typeof client.k.guest
      >['v1']['preview']['app']['notifications']['perRecord.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1PreviewAppNotificationsPerRecordJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.k.guest
            >['v1']['preview']['app']['notifications']['perRecord.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.preview.app.notifications['perRecord.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKGuestGuestSpaceIdV1PreviewAppNotificationsPerRecordJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.k.guest
        >['v1']['preview']['app']['notifications']['perRecord.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.k.guest
            >['v1']['preview']['app']['notifications']['perRecord.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        typeof client.k.guest
      >['v1']['preview']['app']['notifications']['perRecord.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1PreviewAppNotificationsPerRecordJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.k.guest
            >['v1']['preview']['app']['notifications']['perRecord.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.preview.app.notifications['perRecord.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKGuestGuestSpaceIdV1PreviewAppNotificationsPerRecordJsonKey() {
  return [
    'k',
    '/k/guest/{guestSpaceId}/v1/preview/app/notifications/perRecord.json',
    'PUT',
  ] as const
}

export function usePutKGuestGuestSpaceIdV1PreviewAppNotificationsPerRecordJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.k.guest
        >['v1']['preview']['app']['notifications']['perRecord.json']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.k.guest
            >['v1']['preview']['app']['notifications']['perRecord.json']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.k.guest
          >['v1']['preview']['app']['notifications']['perRecord.json']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.k.guest
          >['v1']['preview']['app']['notifications']['perRecord.json']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKGuestGuestSpaceIdV1PreviewAppNotificationsPerRecordJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.k.guest
            >['v1']['preview']['app']['notifications']['perRecord.json']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.k.guest
          >['v1']['preview']['app']['notifications']['perRecord.json']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.k.guest
          >['v1']['preview']['app']['notifications']['perRecord.json']['put']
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
                typeof client.k.guest
              >['v1']['preview']['app']['notifications']['perRecord.json']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.k.guest
              >['v1']['preview']['app']['notifications']['perRecord.json']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.k
          .guest(params)
          .v1.preview.app.notifications['perRecord.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKGuestGuestSpaceIdV1PreviewAppNotificationsReminderJsonKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<
      typeof client.k.guest
    >['v1']['preview']['app']['notifications']['reminder.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return [
    'k',
    '/k/guest/{guestSpaceId}/v1/preview/app/notifications/reminder.json',
    params,
    keyArgs,
  ] as const
}

export function useGetKGuestGuestSpaceIdV1PreviewAppNotificationsReminderJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.k.guest
        >['v1']['preview']['app']['notifications']['reminder.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.k.guest
            >['v1']['preview']['app']['notifications']['reminder.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        typeof client.k.guest
      >['v1']['preview']['app']['notifications']['reminder.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1PreviewAppNotificationsReminderJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.k.guest
            >['v1']['preview']['app']['notifications']['reminder.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.preview.app.notifications['reminder.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKGuestGuestSpaceIdV1PreviewAppNotificationsReminderJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.k.guest
        >['v1']['preview']['app']['notifications']['reminder.json']['get']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.k.guest
            >['v1']['preview']['app']['notifications']['reminder.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<
        typeof client.k.guest
      >['v1']['preview']['app']['notifications']['reminder.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1PreviewAppNotificationsReminderJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.k.guest
            >['v1']['preview']['app']['notifications']['reminder.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.preview.app.notifications['reminder.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKGuestGuestSpaceIdV1PreviewAppNotificationsReminderJsonKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/app/notifications/reminder.json', 'PUT'] as const
}

export function usePutKGuestGuestSpaceIdV1PreviewAppNotificationsReminderJson<
  TError = Exclude<
    Awaited<
      ReturnType<
        ReturnType<
          typeof client.k.guest
        >['v1']['preview']['app']['notifications']['reminder.json']['put']
      >
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.k.guest
            >['v1']['preview']['app']['notifications']['reminder.json']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.k.guest
          >['v1']['preview']['app']['notifications']['reminder.json']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.k.guest
          >['v1']['preview']['app']['notifications']['reminder.json']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKGuestGuestSpaceIdV1PreviewAppNotificationsReminderJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<
              typeof client.k.guest
            >['v1']['preview']['app']['notifications']['reminder.json']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<
            typeof client.k.guest
          >['v1']['preview']['app']['notifications']['reminder.json']['put']
        >[0]
        options?: Parameters<
          ReturnType<
            typeof client.k.guest
          >['v1']['preview']['app']['notifications']['reminder.json']['put']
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
                typeof client.k.guest
              >['v1']['preview']['app']['notifications']['reminder.json']['put']
            >[0]
            options?: Parameters<
              ReturnType<
                typeof client.k.guest
              >['v1']['preview']['app']['notifications']['reminder.json']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.k
          .guest(params)
          .v1.preview.app.notifications['reminder.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKGuestGuestSpaceIdV1PreviewAppPluginsJsonKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<typeof client.k.guest>['v1']['preview']['app']['plugins.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/app/plugins.json', params, keyArgs] as const
}

export function useGetKGuestGuestSpaceIdV1PreviewAppPluginsJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['plugins.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['plugins.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['preview']['app']['plugins.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1PreviewAppPluginsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['plugins.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.preview.app['plugins.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKGuestGuestSpaceIdV1PreviewAppPluginsJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['plugins.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['plugins.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['preview']['app']['plugins.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1PreviewAppPluginsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['plugins.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.preview.app['plugins.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostKGuestGuestSpaceIdV1PreviewAppPluginsJsonKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/app/plugins.json', 'POST'] as const
}

export function usePostKGuestGuestSpaceIdV1PreviewAppPluginsJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['plugins.json']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['plugins.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['plugins.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['plugins.json']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKGuestGuestSpaceIdV1PreviewAppPluginsJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['plugins.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['plugins.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['plugins.json']['post']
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
              ReturnType<typeof client.k.guest>['v1']['preview']['app']['plugins.json']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.k.guest>['v1']['preview']['app']['plugins.json']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.k
          .guest(params)
          .v1.preview.app['plugins.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKGuestGuestSpaceIdV1PreviewAppReportsJsonKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<typeof client.k.guest>['v1']['preview']['app']['reports.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/app/reports.json', params, keyArgs] as const
}

export function useGetKGuestGuestSpaceIdV1PreviewAppReportsJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['reports.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['reports.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['preview']['app']['reports.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1PreviewAppReportsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['reports.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.preview.app['reports.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKGuestGuestSpaceIdV1PreviewAppReportsJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['reports.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['reports.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['preview']['app']['reports.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1PreviewAppReportsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['reports.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.preview.app['reports.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKGuestGuestSpaceIdV1PreviewAppReportsJsonKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/app/reports.json', 'PUT'] as const
}

export function usePutKGuestGuestSpaceIdV1PreviewAppReportsJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['reports.json']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['reports.json']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['reports.json']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['reports.json']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKGuestGuestSpaceIdV1PreviewAppReportsJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['reports.json']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['reports.json']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['reports.json']['put']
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
              ReturnType<typeof client.k.guest>['v1']['preview']['app']['reports.json']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.k.guest>['v1']['preview']['app']['reports.json']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.k
          .guest(params)
          .v1.preview.app['reports.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKGuestGuestSpaceIdV1PreviewAppSettingsJsonKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<typeof client.k.guest>['v1']['preview']['app']['settings.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/app/settings.json', params, keyArgs] as const
}

export function useGetKGuestGuestSpaceIdV1PreviewAppSettingsJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['settings.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['settings.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['preview']['app']['settings.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1PreviewAppSettingsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['settings.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.preview.app['settings.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKGuestGuestSpaceIdV1PreviewAppSettingsJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['settings.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['settings.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['preview']['app']['settings.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1PreviewAppSettingsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['settings.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.preview.app['settings.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKGuestGuestSpaceIdV1PreviewAppSettingsJsonKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/app/settings.json', 'PUT'] as const
}

export function usePutKGuestGuestSpaceIdV1PreviewAppSettingsJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['settings.json']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['settings.json']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['settings.json']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['settings.json']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKGuestGuestSpaceIdV1PreviewAppSettingsJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['settings.json']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['settings.json']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['settings.json']['put']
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
              ReturnType<typeof client.k.guest>['v1']['preview']['app']['settings.json']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.k.guest>['v1']['preview']['app']['settings.json']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.k
          .guest(params)
          .v1.preview.app['settings.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKGuestGuestSpaceIdV1PreviewAppStatusJsonKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<typeof client.k.guest>['v1']['preview']['app']['status.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/app/status.json', params, keyArgs] as const
}

export function useGetKGuestGuestSpaceIdV1PreviewAppStatusJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['status.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['status.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['preview']['app']['status.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1PreviewAppStatusJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['status.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.preview.app['status.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKGuestGuestSpaceIdV1PreviewAppStatusJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['status.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['status.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['preview']['app']['status.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1PreviewAppStatusJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['status.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.preview.app['status.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKGuestGuestSpaceIdV1PreviewAppStatusJsonKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/app/status.json', 'PUT'] as const
}

export function usePutKGuestGuestSpaceIdV1PreviewAppStatusJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['status.json']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['status.json']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['status.json']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['status.json']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKGuestGuestSpaceIdV1PreviewAppStatusJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['app']['status.json']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['status.json']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['status.json']['put']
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
              ReturnType<typeof client.k.guest>['v1']['preview']['app']['status.json']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.k.guest>['v1']['preview']['app']['status.json']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.k
          .guest(params)
          .v1.preview.app['status.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKGuestGuestSpaceIdV1PreviewAppViewsJsonKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<typeof client.k.guest>['v1']['preview']['app']['views.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/app/views.json', params, keyArgs] as const
}

export function useGetKGuestGuestSpaceIdV1PreviewAppViewsJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['views.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['views.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['preview']['app']['views.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1PreviewAppViewsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['views.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.preview.app['views.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKGuestGuestSpaceIdV1PreviewAppViewsJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['views.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['views.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['preview']['app']['views.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1PreviewAppViewsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['views.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.preview.app['views.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKGuestGuestSpaceIdV1PreviewAppViewsJsonKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/app/views.json', 'PUT'] as const
}

export function usePutKGuestGuestSpaceIdV1PreviewAppViewsJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['views.json']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['views.json']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['views.json']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['views.json']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKGuestGuestSpaceIdV1PreviewAppViewsJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['app']['views.json']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['views.json']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['app']['views.json']['put']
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
              ReturnType<typeof client.k.guest>['v1']['preview']['app']['views.json']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.k.guest>['v1']['preview']['app']['views.json']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.k
          .guest(params)
          .v1.preview.app['views.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKGuestGuestSpaceIdV1PreviewFieldAclJsonKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<typeof client.k.guest>['v1']['preview']['field']['acl.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/field/acl.json', params, keyArgs] as const
}

export function useGetKGuestGuestSpaceIdV1PreviewFieldAclJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['field']['acl.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['field']['acl.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['preview']['field']['acl.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1PreviewFieldAclJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['field']['acl.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.preview.field['acl.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKGuestGuestSpaceIdV1PreviewFieldAclJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['field']['acl.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['field']['acl.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['preview']['field']['acl.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1PreviewFieldAclJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['field']['acl.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.preview.field['acl.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKGuestGuestSpaceIdV1PreviewFieldAclJsonKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/field/acl.json', 'PUT'] as const
}

export function usePutKGuestGuestSpaceIdV1PreviewFieldAclJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['field']['acl.json']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['field']['acl.json']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['field']['acl.json']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['field']['acl.json']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKGuestGuestSpaceIdV1PreviewFieldAclJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['field']['acl.json']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['field']['acl.json']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['field']['acl.json']['put']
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
              ReturnType<typeof client.k.guest>['v1']['preview']['field']['acl.json']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.k.guest>['v1']['preview']['field']['acl.json']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.k
          .guest(params)
          .v1.preview.field['acl.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKGuestGuestSpaceIdV1PreviewFormJsonKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['preview']['form.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/form.json', params, keyArgs] as const
}

export function useGetKGuestGuestSpaceIdV1PreviewFormJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['form.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['form.json']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['preview']['form.json']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1PreviewFormJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['form.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.preview['form.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKGuestGuestSpaceIdV1PreviewFormJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['form.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['form.json']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['preview']['form.json']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1PreviewFormJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['form.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.preview['form.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKGuestGuestSpaceIdV1PreviewRecordAclJsonKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<typeof client.k.guest>['v1']['preview']['record']['acl.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/record/acl.json', params, keyArgs] as const
}

export function useGetKGuestGuestSpaceIdV1PreviewRecordAclJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['record']['acl.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['record']['acl.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['preview']['record']['acl.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1PreviewRecordAclJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['record']['acl.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.preview.record['acl.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKGuestGuestSpaceIdV1PreviewRecordAclJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['record']['acl.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['record']['acl.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['preview']['record']['acl.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1PreviewRecordAclJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['record']['acl.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.preview.record['acl.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKGuestGuestSpaceIdV1PreviewRecordAclJsonKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/preview/record/acl.json', 'PUT'] as const
}

export function usePutKGuestGuestSpaceIdV1PreviewRecordAclJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['preview']['record']['acl.json']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['record']['acl.json']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['record']['acl.json']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['record']['acl.json']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKGuestGuestSpaceIdV1PreviewRecordAclJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['preview']['record']['acl.json']['put']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['record']['acl.json']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['preview']['record']['acl.json']['put']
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
              ReturnType<typeof client.k.guest>['v1']['preview']['record']['acl.json']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.k.guest>['v1']['preview']['record']['acl.json']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.k
          .guest(params)
          .v1.preview.record['acl.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKGuestGuestSpaceIdV1RecordJsonKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['record.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/record.json', params, keyArgs] as const
}

export function useGetKGuestGuestSpaceIdV1RecordJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['record.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['record.json']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['record.json']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1RecordJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['record.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.guest(params).v1['record.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKGuestGuestSpaceIdV1RecordJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['record.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['record.json']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['record.json']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1RecordJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['record.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.guest(params).v1['record.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKGuestGuestSpaceIdV1RecordJsonKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/record.json', 'PUT'] as const
}

export function usePutKGuestGuestSpaceIdV1RecordJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['record.json']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['record.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.k.guest>['v1']['record.json']['put']>[0]
        options?: Parameters<ReturnType<typeof client.k.guest>['v1']['record.json']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKGuestGuestSpaceIdV1RecordJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['record.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.k.guest>['v1']['record.json']['put']>[0]
        options?: Parameters<ReturnType<typeof client.k.guest>['v1']['record.json']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.k.guest>['v1']['record.json']['put']>[0]
            options?: Parameters<ReturnType<typeof client.k.guest>['v1']['record.json']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k
          .guest(params)
          .v1['record.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostKGuestGuestSpaceIdV1RecordJsonKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/record.json', 'POST'] as const
}

export function usePostKGuestGuestSpaceIdV1RecordJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['record.json']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['record.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.k.guest>['v1']['record.json']['post']>[0]
        options?: Parameters<ReturnType<typeof client.k.guest>['v1']['record.json']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKGuestGuestSpaceIdV1RecordJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['record.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.k.guest>['v1']['record.json']['post']>[0]
        options?: Parameters<ReturnType<typeof client.k.guest>['v1']['record.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.k.guest>['v1']['record.json']['post']>[0]
            options?: Parameters<ReturnType<typeof client.k.guest>['v1']['record.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k
          .guest(params)
          .v1['record.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKGuestGuestSpaceIdV1RecordAclJsonKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['record']['acl.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/record/acl.json', params, keyArgs] as const
}

export function useGetKGuestGuestSpaceIdV1RecordAclJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['acl.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['acl.json']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['record']['acl.json']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1RecordAclJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['acl.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.record['acl.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKGuestGuestSpaceIdV1RecordAclJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['acl.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['acl.json']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['record']['acl.json']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1RecordAclJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['acl.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.record['acl.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKGuestGuestSpaceIdV1RecordAclJsonKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/record/acl.json', 'PUT'] as const
}

export function usePutKGuestGuestSpaceIdV1RecordAclJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['acl.json']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['acl.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.k.guest>['v1']['record']['acl.json']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['record']['acl.json']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKGuestGuestSpaceIdV1RecordAclJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['acl.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.k.guest>['v1']['record']['acl.json']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['record']['acl.json']['put']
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
              ReturnType<typeof client.k.guest>['v1']['record']['acl.json']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.k.guest>['v1']['record']['acl.json']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.k
          .guest(params)
          .v1.record['acl.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutKGuestGuestSpaceIdV1RecordAssigneesJsonKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/record/assignees.json', 'PUT'] as const
}

export function usePutKGuestGuestSpaceIdV1RecordAssigneesJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['assignees.json']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['assignees.json']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.k.guest>['v1']['record']['assignees.json']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['record']['assignees.json']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKGuestGuestSpaceIdV1RecordAssigneesJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['assignees.json']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.k.guest>['v1']['record']['assignees.json']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['record']['assignees.json']['put']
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
              ReturnType<typeof client.k.guest>['v1']['record']['assignees.json']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.k.guest>['v1']['record']['assignees.json']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.k
          .guest(params)
          .v1.record['assignees.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostKGuestGuestSpaceIdV1RecordCommentJsonKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/record/comment.json', 'POST'] as const
}

export function usePostKGuestGuestSpaceIdV1RecordCommentJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['comment.json']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['comment.json']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.k.guest>['v1']['record']['comment.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['record']['comment.json']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKGuestGuestSpaceIdV1RecordCommentJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['comment.json']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.k.guest>['v1']['record']['comment.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['record']['comment.json']['post']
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
              ReturnType<typeof client.k.guest>['v1']['record']['comment.json']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.k.guest>['v1']['record']['comment.json']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.k
          .guest(params)
          .v1.record['comment.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteKGuestGuestSpaceIdV1RecordCommentJsonKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/record/comment.json', 'DELETE'] as const
}

export function useDeleteKGuestGuestSpaceIdV1RecordCommentJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['comment.json']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['comment.json']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.k.guest>['v1']['record']['comment.json']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['record']['comment.json']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteKGuestGuestSpaceIdV1RecordCommentJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['comment.json']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.k.guest>['v1']['record']['comment.json']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['record']['comment.json']['delete']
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
              ReturnType<typeof client.k.guest>['v1']['record']['comment.json']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.k.guest>['v1']['record']['comment.json']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.k
          .guest(params)
          .v1.record['comment.json'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKGuestGuestSpaceIdV1RecordCommentsJsonKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['record']['comments.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/record/comments.json', params, keyArgs] as const
}

export function useGetKGuestGuestSpaceIdV1RecordCommentsJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['comments.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['comments.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['record']['comments.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1RecordCommentsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['comments.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.record['comments.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKGuestGuestSpaceIdV1RecordCommentsJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['comments.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['comments.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['record']['comments.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1RecordCommentsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['comments.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.record['comments.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKGuestGuestSpaceIdV1RecordStatusJsonKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/record/status.json', 'PUT'] as const
}

export function usePutKGuestGuestSpaceIdV1RecordStatusJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['status.json']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['status.json']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.k.guest>['v1']['record']['status.json']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['record']['status.json']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKGuestGuestSpaceIdV1RecordStatusJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['record']['status.json']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.k.guest>['v1']['record']['status.json']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['record']['status.json']['put']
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
              ReturnType<typeof client.k.guest>['v1']['record']['status.json']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.k.guest>['v1']['record']['status.json']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.k
          .guest(params)
          .v1.record['status.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKGuestGuestSpaceIdV1RecordsJsonKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['records.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/records.json', params, keyArgs] as const
}

export function useGetKGuestGuestSpaceIdV1RecordsJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['records.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['records.json']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['records.json']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1RecordsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['records.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.guest(params).v1['records.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKGuestGuestSpaceIdV1RecordsJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['records.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['records.json']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['records.json']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1RecordsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['records.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.guest(params).v1['records.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKGuestGuestSpaceIdV1RecordsJsonKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/records.json', 'PUT'] as const
}

export function usePutKGuestGuestSpaceIdV1RecordsJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['records.json']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['records.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.k.guest>['v1']['records.json']['put']>[0]
        options?: Parameters<ReturnType<typeof client.k.guest>['v1']['records.json']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKGuestGuestSpaceIdV1RecordsJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['records.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.k.guest>['v1']['records.json']['put']>[0]
        options?: Parameters<ReturnType<typeof client.k.guest>['v1']['records.json']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.k.guest>['v1']['records.json']['put']>[0]
            options?: Parameters<ReturnType<typeof client.k.guest>['v1']['records.json']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k
          .guest(params)
          .v1['records.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostKGuestGuestSpaceIdV1RecordsJsonKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/records.json', 'POST'] as const
}

export function usePostKGuestGuestSpaceIdV1RecordsJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['records.json']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['records.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.k.guest>['v1']['records.json']['post']>[0]
        options?: Parameters<ReturnType<typeof client.k.guest>['v1']['records.json']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKGuestGuestSpaceIdV1RecordsJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['records.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.k.guest>['v1']['records.json']['post']>[0]
        options?: Parameters<ReturnType<typeof client.k.guest>['v1']['records.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.k.guest>['v1']['records.json']['post']>[0]
            options?: Parameters<ReturnType<typeof client.k.guest>['v1']['records.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k
          .guest(params)
          .v1['records.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteKGuestGuestSpaceIdV1RecordsJsonKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/records.json', 'DELETE'] as const
}

export function useDeleteKGuestGuestSpaceIdV1RecordsJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['records.json']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['records.json']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.k.guest>['v1']['records.json']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.k.guest>['v1']['records.json']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteKGuestGuestSpaceIdV1RecordsJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['records.json']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.k.guest>['v1']['records.json']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.k.guest>['v1']['records.json']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.k.guest>['v1']['records.json']['delete']>[0]
            options?: Parameters<
              ReturnType<typeof client.k.guest>['v1']['records.json']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.k
          .guest(params)
          .v1['records.json'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKGuestGuestSpaceIdV1RecordsAclEvaluateJsonKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<
    ReturnType<typeof client.k.guest>['v1']['records']['acl']['evaluate.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/records/acl/evaluate.json', params, keyArgs] as const
}

export function useGetKGuestGuestSpaceIdV1RecordsAclEvaluateJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['records']['acl']['evaluate.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['records']['acl']['evaluate.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['records']['acl']['evaluate.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1RecordsAclEvaluateJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['records']['acl']['evaluate.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.records.acl['evaluate.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKGuestGuestSpaceIdV1RecordsAclEvaluateJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['records']['acl']['evaluate.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['records']['acl']['evaluate.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<
      ReturnType<typeof client.k.guest>['v1']['records']['acl']['evaluate.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1RecordsAclEvaluateJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['records']['acl']['evaluate.json']['get']
          >
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.records.acl['evaluate.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKGuestGuestSpaceIdV1RecordsCursorJsonKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['records']['cursor.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/records/cursor.json', params, keyArgs] as const
}

export function useGetKGuestGuestSpaceIdV1RecordsCursorJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['records']['cursor.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['records']['cursor.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['records']['cursor.json']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1RecordsCursorJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['records']['cursor.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.records['cursor.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKGuestGuestSpaceIdV1RecordsCursorJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['records']['cursor.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['records']['cursor.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['records']['cursor.json']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1RecordsCursorJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['records']['cursor.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.records['cursor.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostKGuestGuestSpaceIdV1RecordsCursorJsonKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/records/cursor.json', 'POST'] as const
}

export function usePostKGuestGuestSpaceIdV1RecordsCursorJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['records']['cursor.json']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['records']['cursor.json']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.k.guest>['v1']['records']['cursor.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['records']['cursor.json']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKGuestGuestSpaceIdV1RecordsCursorJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['records']['cursor.json']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.k.guest>['v1']['records']['cursor.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['records']['cursor.json']['post']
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
              ReturnType<typeof client.k.guest>['v1']['records']['cursor.json']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.k.guest>['v1']['records']['cursor.json']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.k
          .guest(params)
          .v1.records['cursor.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteKGuestGuestSpaceIdV1RecordsCursorJsonKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/records/cursor.json', 'DELETE'] as const
}

export function useDeleteKGuestGuestSpaceIdV1RecordsCursorJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['records']['cursor.json']['delete']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['records']['cursor.json']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.k.guest>['v1']['records']['cursor.json']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['records']['cursor.json']['delete']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteKGuestGuestSpaceIdV1RecordsCursorJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['records']['cursor.json']['delete']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.k.guest>['v1']['records']['cursor.json']['delete']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['records']['cursor.json']['delete']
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
              ReturnType<typeof client.k.guest>['v1']['records']['cursor.json']['delete']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.k.guest>['v1']['records']['cursor.json']['delete']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.k
          .guest(params)
          .v1.records['cursor.json'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutKGuestGuestSpaceIdV1RecordsStatusJsonKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/records/status.json', 'PUT'] as const
}

export function usePutKGuestGuestSpaceIdV1RecordsStatusJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['records']['status.json']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['records']['status.json']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.k.guest>['v1']['records']['status.json']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['records']['status.json']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKGuestGuestSpaceIdV1RecordsStatusJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['records']['status.json']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.k.guest>['v1']['records']['status.json']['put']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['records']['status.json']['put']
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
              ReturnType<typeof client.k.guest>['v1']['records']['status.json']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.k.guest>['v1']['records']['status.json']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.k
          .guest(params)
          .v1.records['status.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostKGuestGuestSpaceIdV1SearchJsonKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/search.json', 'POST'] as const
}

export function usePostKGuestGuestSpaceIdV1SearchJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['search.json']['post']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['search.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.k.guest>['v1']['search.json']['post']>[0]
        options?: Parameters<ReturnType<typeof client.k.guest>['v1']['search.json']['post']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKGuestGuestSpaceIdV1SearchJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['search.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.k.guest>['v1']['search.json']['post']>[0]
        options?: Parameters<ReturnType<typeof client.k.guest>['v1']['search.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.k.guest>['v1']['search.json']['post']>[0]
            options?: Parameters<ReturnType<typeof client.k.guest>['v1']['search.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k
          .guest(params)
          .v1['search.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKGuestGuestSpaceIdV1SpaceJsonKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['space.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/space.json', params, keyArgs] as const
}

export function useGetKGuestGuestSpaceIdV1SpaceJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['space.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['space.json']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['space.json']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1SpaceJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['space.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.guest(params).v1['space.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKGuestGuestSpaceIdV1SpaceJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['space.json']['get']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['space.json']['get']>>,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['space.json']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1SpaceJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['space.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.guest(params).v1['space.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKGuestGuestSpaceIdV1SpaceJsonKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/space.json', 'PUT'] as const
}

export function usePutKGuestGuestSpaceIdV1SpaceJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['space.json']['put']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['space.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.k.guest>['v1']['space.json']['put']>[0]
        options?: Parameters<ReturnType<typeof client.k.guest>['v1']['space.json']['put']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKGuestGuestSpaceIdV1SpaceJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['space.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.k.guest>['v1']['space.json']['put']>[0]
        options?: Parameters<ReturnType<typeof client.k.guest>['v1']['space.json']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.k.guest>['v1']['space.json']['put']>[0]
            options?: Parameters<ReturnType<typeof client.k.guest>['v1']['space.json']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k
          .guest(params)
          .v1['space.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteKGuestGuestSpaceIdV1SpaceJsonKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/space.json', 'DELETE'] as const
}

export function useDeleteKGuestGuestSpaceIdV1SpaceJson<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['space.json']['delete']>>['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['space.json']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.k.guest>['v1']['space.json']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.k.guest>['v1']['space.json']['delete']>[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteKGuestGuestSpaceIdV1SpaceJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['space.json']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.k.guest>['v1']['space.json']['delete']>[0]
        options?: Parameters<ReturnType<typeof client.k.guest>['v1']['space.json']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<ReturnType<typeof client.k.guest>['v1']['space.json']['delete']>[0]
            options?: Parameters<ReturnType<typeof client.k.guest>['v1']['space.json']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k
          .guest(params)
          .v1['space.json'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutKGuestGuestSpaceIdV1SpaceBodyJsonKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/space/body.json', 'PUT'] as const
}

export function usePutKGuestGuestSpaceIdV1SpaceBodyJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['space']['body.json']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['space']['body.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.k.guest>['v1']['space']['body.json']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['space']['body.json']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKGuestGuestSpaceIdV1SpaceBodyJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['space']['body.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.k.guest>['v1']['space']['body.json']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['space']['body.json']['put']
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
              ReturnType<typeof client.k.guest>['v1']['space']['body.json']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.k.guest>['v1']['space']['body.json']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.k
          .guest(params)
          .v1.space['body.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutKGuestGuestSpaceIdV1SpaceGuestsJsonKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/space/guests.json', 'PUT'] as const
}

export function usePutKGuestGuestSpaceIdV1SpaceGuestsJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['space']['guests.json']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['space']['guests.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.k.guest>['v1']['space']['guests.json']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['space']['guests.json']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKGuestGuestSpaceIdV1SpaceGuestsJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['space']['guests.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.k.guest>['v1']['space']['guests.json']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['space']['guests.json']['put']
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
              ReturnType<typeof client.k.guest>['v1']['space']['guests.json']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.k.guest>['v1']['space']['guests.json']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.k
          .guest(params)
          .v1.space['guests.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKGuestGuestSpaceIdV1SpaceMembersJsonKey(
  params: Parameters<typeof client.k.guest>[0],
  options: Parameters<ReturnType<typeof client.k.guest>['v1']['space']['members.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/space/members.json', params, keyArgs] as const
}

export function useGetKGuestGuestSpaceIdV1SpaceMembersJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['space']['members.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['space']['members.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['space']['members.json']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1SpaceMembersJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['space']['members.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.space['members.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKGuestGuestSpaceIdV1SpaceMembersJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['space']['members.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['space']['members.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options: Parameters<ReturnType<typeof client.k.guest>['v1']['space']['members.json']['get']>[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1SpaceMembersJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['space']['members.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.space['members.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKGuestGuestSpaceIdV1SpaceMembersJsonKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/space/members.json', 'PUT'] as const
}

export function usePutKGuestGuestSpaceIdV1SpaceMembersJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['space']['members.json']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['space']['members.json']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.k.guest>['v1']['space']['members.json']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['space']['members.json']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKGuestGuestSpaceIdV1SpaceMembersJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['space']['members.json']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.k.guest>['v1']['space']['members.json']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['space']['members.json']['put']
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
              ReturnType<typeof client.k.guest>['v1']['space']['members.json']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.k.guest>['v1']['space']['members.json']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.k
          .guest(params)
          .v1.space['members.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutKGuestGuestSpaceIdV1SpaceThreadJsonKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/space/thread.json', 'PUT'] as const
}

export function usePutKGuestGuestSpaceIdV1SpaceThreadJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['space']['thread.json']['put']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['space']['thread.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.k.guest>['v1']['space']['thread.json']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['space']['thread.json']['put']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKGuestGuestSpaceIdV1SpaceThreadJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<ReturnType<typeof client.k.guest>['v1']['space']['thread.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.k.guest>['v1']['space']['thread.json']['put']>[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['space']['thread.json']['put']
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
              ReturnType<typeof client.k.guest>['v1']['space']['thread.json']['put']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.k.guest>['v1']['space']['thread.json']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.k
          .guest(params)
          .v1.space['thread.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostKGuestGuestSpaceIdV1SpaceThreadJsonKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/space/thread.json', 'POST'] as const
}

export function usePostKGuestGuestSpaceIdV1SpaceThreadJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['space']['thread.json']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['space']['thread.json']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.k.guest>['v1']['space']['thread.json']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['space']['thread.json']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKGuestGuestSpaceIdV1SpaceThreadJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['space']['thread.json']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<ReturnType<typeof client.k.guest>['v1']['space']['thread.json']['post']>[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['space']['thread.json']['post']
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
              ReturnType<typeof client.k.guest>['v1']['space']['thread.json']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.k.guest>['v1']['space']['thread.json']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.k
          .guest(params)
          .v1.space['thread.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostKGuestGuestSpaceIdV1SpaceThreadCommentJsonKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/space/thread/comment.json', 'POST'] as const
}

export function usePostKGuestGuestSpaceIdV1SpaceThreadCommentJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['space']['thread']['comment.json']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['space']['thread']['comment.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.k.guest>['v1']['space']['thread']['comment.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['space']['thread']['comment.json']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKGuestGuestSpaceIdV1SpaceThreadCommentJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<
            ReturnType<typeof client.k.guest>['v1']['space']['thread']['comment.json']['post']
          >
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.k.guest>['v1']['space']['thread']['comment.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['space']['thread']['comment.json']['post']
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
              ReturnType<typeof client.k.guest>['v1']['space']['thread']['comment.json']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.k.guest>['v1']['space']['thread']['comment.json']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.k
          .guest(params)
          .v1.space.thread['comment.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKGuestGuestSpaceIdV1SpacesStatisticsJsonKey(
  params: Parameters<typeof client.k.guest>[0],
  options?: Parameters<
    ReturnType<typeof client.k.guest>['v1']['spaces']['statistics.json']['get']
  >[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/guest/{guestSpaceId}/v1/spaces/statistics.json', params, keyArgs] as const
}

export function useGetKGuestGuestSpaceIdV1SpacesStatisticsJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['spaces']['statistics.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['spaces']['statistics.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.k.guest>['v1']['spaces']['statistics.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1SpacesStatisticsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['spaces']['statistics.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.spaces['statistics.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKGuestGuestSpaceIdV1SpacesStatisticsJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['spaces']['statistics.json']['get']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    swr?: SWRConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['spaces']['statistics.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    > & { swrKey?: Key; enabled?: boolean }
    options?: Parameters<
      ReturnType<typeof client.k.guest>['v1']['spaces']['statistics.json']['get']
    >[0]
  },
) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKGuestGuestSpaceIdV1SpacesStatisticsJsonKey(params, clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['spaces']['statistics.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k
          .guest(params)
          .v1.spaces['statistics.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostKGuestGuestSpaceIdV1TemplateSpaceJsonKey() {
  return ['k', '/k/guest/{guestSpaceId}/v1/template/space.json', 'POST'] as const
}

export function usePostKGuestGuestSpaceIdV1TemplateSpaceJson<
  TError = Exclude<
    Awaited<
      ReturnType<ReturnType<typeof client.k.guest>['v1']['template']['space.json']['post']>
    >['error'],
    null
  >,
>(
  params: Parameters<typeof client.k.guest>[0],
  options?: {
    mutation?: SWRMutationConfiguration<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['template']['space.json']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.k.guest>['v1']['template']['space.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['template']['space.json']['post']
        >[1]
      }
    > & { swrKey?: Key; throwOnError?: boolean }
  },
) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKGuestGuestSpaceIdV1TemplateSpaceJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<ReturnType<typeof client.k.guest>['v1']['template']['space.json']['post']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<
          ReturnType<typeof client.k.guest>['v1']['template']['space.json']['post']
        >[0]
        options?: Parameters<
          ReturnType<typeof client.k.guest>['v1']['template']['space.json']['post']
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
              ReturnType<typeof client.k.guest>['v1']['template']['space.json']['post']
            >[0]
            options?: Parameters<
              ReturnType<typeof client.k.guest>['v1']['template']['space.json']['post']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.k
          .guest(params)
          .v1.template['space.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostKGuestV1SearchJsonKey() {
  return ['k', '/k/guest/v1/search.json', 'POST'] as const
}

export function usePostKGuestV1SearchJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.guest.v1)['search.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.guest.v1)['search.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.k.guest.v1)['search.json']['post']>[0]
      options?: Parameters<(typeof client.k.guest.v1)['search.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKGuestV1SearchJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.k.guest.v1)['search.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.k.guest.v1)['search.json']['post']>[0]
        options?: Parameters<(typeof client.k.guest.v1)['search.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.k.guest.v1)['search.json']['post']>[0]
            options?: Parameters<(typeof client.k.guest.v1)['search.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k.guest.v1['search.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKV1AppJsonKey(
  options: Parameters<(typeof client.k.v1)['app.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/app.json', keyArgs] as const
}

export function useGetKV1AppJson<
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['app.json']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client.k.v1)['app.json']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1)['app.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1AppJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1)['app.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1['app.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKV1AppJson<
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['app.json']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client.k.v1)['app.json']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1)['app.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1AppJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1)['app.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1['app.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKV1AppAclJsonKey(
  options: Parameters<(typeof client.k.v1.app)['acl.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/app/acl.json', keyArgs] as const
}

export function useGetKV1AppAclJson<
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1.app)['acl.json']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.app)['acl.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.app)['acl.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1AppAclJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.app)['acl.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.app['acl.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKV1AppAclJson<
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1.app)['acl.json']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.app)['acl.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.app)['acl.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1AppAclJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.app)['acl.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.app['acl.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKV1AppAclJsonKey() {
  return ['k', '/k/v1/app/acl.json', 'PUT'] as const
}

export function usePutKV1AppAclJson<
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1.app)['acl.json']['put']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.app)['acl.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.k.v1.app)['acl.json']['put']>[0]
      options?: Parameters<(typeof client.k.v1.app)['acl.json']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKV1AppAclJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.app)['acl.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.k.v1.app)['acl.json']['put']>[0]
        options?: Parameters<(typeof client.k.v1.app)['acl.json']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.k.v1.app)['acl.json']['put']>[0]
            options?: Parameters<(typeof client.k.v1.app)['acl.json']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k.v1.app['acl.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKV1AppActionsJsonKey(
  options: Parameters<(typeof client.k.v1.app)['actions.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/app/actions.json', keyArgs] as const
}

export function useGetKV1AppActionsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app)['actions.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.app)['actions.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.app)['actions.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1AppActionsJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.app)['actions.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.app['actions.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKV1AppActionsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app)['actions.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.app)['actions.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.app)['actions.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1AppActionsJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.app)['actions.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.app['actions.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKV1AppAdminNotesJsonKey(
  options: Parameters<(typeof client.k.v1.app)['adminNotes.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/app/adminNotes.json', keyArgs] as const
}

export function useGetKV1AppAdminNotesJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app)['adminNotes.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.app)['adminNotes.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.app)['adminNotes.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1AppAdminNotesJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.app)['adminNotes.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.app['adminNotes.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKV1AppAdminNotesJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app)['adminNotes.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.app)['adminNotes.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.app)['adminNotes.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1AppAdminNotesJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.app)['adminNotes.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.app['adminNotes.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKV1AppCustomizeJsonKey(
  options: Parameters<(typeof client.k.v1.app)['customize.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/app/customize.json', keyArgs] as const
}

export function useGetKV1AppCustomizeJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app)['customize.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.app)['customize.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.app)['customize.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1AppCustomizeJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.app)['customize.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.app['customize.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKV1AppCustomizeJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app)['customize.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.app)['customize.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.app)['customize.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1AppCustomizeJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.app)['customize.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.app['customize.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKV1AppFormFieldsJsonKey(
  options: Parameters<(typeof client.k.v1.app.form)['fields.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/app/form/fields.json', keyArgs] as const
}

export function useGetKV1AppFormFieldsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app.form)['fields.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.app.form)['fields.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.app.form)['fields.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1AppFormFieldsJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.app.form)['fields.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.app.form['fields.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKV1AppFormFieldsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app.form)['fields.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.app.form)['fields.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.app.form)['fields.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1AppFormFieldsJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.app.form)['fields.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.app.form['fields.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKV1AppFormLayoutJsonKey(
  options: Parameters<(typeof client.k.v1.app.form)['layout.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/app/form/layout.json', keyArgs] as const
}

export function useGetKV1AppFormLayoutJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app.form)['layout.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.app.form)['layout.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.app.form)['layout.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1AppFormLayoutJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.app.form)['layout.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.app.form['layout.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKV1AppFormLayoutJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app.form)['layout.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.app.form)['layout.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.app.form)['layout.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1AppFormLayoutJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.app.form)['layout.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.app.form['layout.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostKV1AppMoveJsonKey() {
  return ['k', '/k/v1/app/move.json', 'POST'] as const
}

export function usePostKV1AppMoveJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app)['move.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.app)['move.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.k.v1.app)['move.json']['post']>[0]
      options?: Parameters<(typeof client.k.v1.app)['move.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKV1AppMoveJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.app)['move.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.k.v1.app)['move.json']['post']>[0]
        options?: Parameters<(typeof client.k.v1.app)['move.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.k.v1.app)['move.json']['post']>[0]
            options?: Parameters<(typeof client.k.v1.app)['move.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k.v1.app['move.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKV1AppNotificationsGeneralJsonKey(
  options: Parameters<(typeof client.k.v1.app.notifications)['general.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/app/notifications/general.json', keyArgs] as const
}

export function useGetKV1AppNotificationsGeneralJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app.notifications)['general.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.app.notifications)['general.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.app.notifications)['general.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1AppNotificationsGeneralJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.app.notifications)['general.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.k.v1.app.notifications['general.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKV1AppNotificationsGeneralJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app.notifications)['general.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.app.notifications)['general.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.app.notifications)['general.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1AppNotificationsGeneralJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.app.notifications)['general.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.k.v1.app.notifications['general.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKV1AppNotificationsPerRecordJsonKey(
  options: Parameters<(typeof client.k.v1.app.notifications)['perRecord.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/app/notifications/perRecord.json', keyArgs] as const
}

export function useGetKV1AppNotificationsPerRecordJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app.notifications)['perRecord.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.app.notifications)['perRecord.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.app.notifications)['perRecord.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1AppNotificationsPerRecordJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.app.notifications)['perRecord.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.k.v1.app.notifications['perRecord.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKV1AppNotificationsPerRecordJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app.notifications)['perRecord.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.app.notifications)['perRecord.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.app.notifications)['perRecord.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1AppNotificationsPerRecordJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.app.notifications)['perRecord.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.k.v1.app.notifications['perRecord.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKV1AppNotificationsReminderJsonKey(
  options: Parameters<(typeof client.k.v1.app.notifications)['reminder.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/app/notifications/reminder.json', keyArgs] as const
}

export function useGetKV1AppNotificationsReminderJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app.notifications)['reminder.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.app.notifications)['reminder.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.app.notifications)['reminder.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1AppNotificationsReminderJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.app.notifications)['reminder.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.k.v1.app.notifications['reminder.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKV1AppNotificationsReminderJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app.notifications)['reminder.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.app.notifications)['reminder.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.app.notifications)['reminder.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1AppNotificationsReminderJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.app.notifications)['reminder.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.k.v1.app.notifications['reminder.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKV1AppPluginsJsonKey(
  options: Parameters<(typeof client.k.v1.app)['plugins.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/app/plugins.json', keyArgs] as const
}

export function useGetKV1AppPluginsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app)['plugins.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.app)['plugins.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.app)['plugins.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1AppPluginsJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.app)['plugins.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.app['plugins.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKV1AppPluginsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app)['plugins.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.app)['plugins.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.app)['plugins.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1AppPluginsJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.app)['plugins.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.app['plugins.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKV1AppReportsJsonKey(
  options: Parameters<(typeof client.k.v1.app)['reports.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/app/reports.json', keyArgs] as const
}

export function useGetKV1AppReportsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app)['reports.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.app)['reports.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.app)['reports.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1AppReportsJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.app)['reports.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.app['reports.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKV1AppReportsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app)['reports.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.app)['reports.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.app)['reports.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1AppReportsJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.app)['reports.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.app['reports.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKV1AppSettingsJsonKey(
  options: Parameters<(typeof client.k.v1.app)['settings.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/app/settings.json', keyArgs] as const
}

export function useGetKV1AppSettingsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app)['settings.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.app)['settings.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.app)['settings.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1AppSettingsJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.app)['settings.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.app['settings.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKV1AppSettingsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app)['settings.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.app)['settings.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.app)['settings.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1AppSettingsJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.app)['settings.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.app['settings.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKV1AppStatusJsonKey(
  options: Parameters<(typeof client.k.v1.app)['status.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/app/status.json', keyArgs] as const
}

export function useGetKV1AppStatusJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app)['status.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.app)['status.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.app)['status.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1AppStatusJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.app)['status.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.app['status.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKV1AppStatusJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app)['status.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.app)['status.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.app)['status.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1AppStatusJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.app)['status.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.app['status.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKV1AppViewsJsonKey(
  options: Parameters<(typeof client.k.v1.app)['views.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/app/views.json', keyArgs] as const
}

export function useGetKV1AppViewsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app)['views.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.app)['views.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.app)['views.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1AppViewsJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.app)['views.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.app['views.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKV1AppViewsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.app)['views.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.app)['views.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.app)['views.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1AppViewsJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.app)['views.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.app['views.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKV1AppsJsonKey(
  options?: Parameters<(typeof client.k.v1)['apps.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/apps.json', keyArgs] as const
}

export function useGetKV1AppsJson<
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['apps.json']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client.k.v1)['apps.json']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.k.v1)['apps.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1AppsJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1)['apps.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1['apps.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKV1AppsJson<
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['apps.json']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client.k.v1)['apps.json']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.k.v1)['apps.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1AppsJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1)['apps.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1['apps.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKV1AppsStatisticsJsonKey(
  options?: Parameters<(typeof client.k.v1.apps)['statistics.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/apps/statistics.json', keyArgs] as const
}

export function useGetKV1AppsStatisticsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.apps)['statistics.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.apps)['statistics.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.k.v1.apps)['statistics.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1AppsStatisticsJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.apps)['statistics.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.apps['statistics.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKV1AppsStatisticsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.apps)['statistics.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.apps)['statistics.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.k.v1.apps)['statistics.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1AppsStatisticsJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.apps)['statistics.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.apps['statistics.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostKV1BulkRequestJsonKey() {
  return ['k', '/k/v1/bulkRequest.json', 'POST'] as const
}

export function usePostKV1BulkRequestJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1)['bulkRequest.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1)['bulkRequest.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.k.v1)['bulkRequest.json']['post']>[0]
      options?: Parameters<(typeof client.k.v1)['bulkRequest.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKV1BulkRequestJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1)['bulkRequest.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.k.v1)['bulkRequest.json']['post']>[0]
        options?: Parameters<(typeof client.k.v1)['bulkRequest.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.k.v1)['bulkRequest.json']['post']>[0]
            options?: Parameters<(typeof client.k.v1)['bulkRequest.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k.v1['bulkRequest.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKV1FieldAclJsonKey(
  options: Parameters<(typeof client.k.v1.field)['acl.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/field/acl.json', keyArgs] as const
}

export function useGetKV1FieldAclJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.field)['acl.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.field)['acl.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.field)['acl.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1FieldAclJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.field)['acl.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.field['acl.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKV1FieldAclJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.field)['acl.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.field)['acl.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.field)['acl.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1FieldAclJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.field)['acl.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.field['acl.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKV1FieldAclJsonKey() {
  return ['k', '/k/v1/field/acl.json', 'PUT'] as const
}

export function usePutKV1FieldAclJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.field)['acl.json']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.field)['acl.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.k.v1.field)['acl.json']['put']>[0]
      options?: Parameters<(typeof client.k.v1.field)['acl.json']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKV1FieldAclJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.field)['acl.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.k.v1.field)['acl.json']['put']>[0]
        options?: Parameters<(typeof client.k.v1.field)['acl.json']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.k.v1.field)['acl.json']['put']>[0]
            options?: Parameters<(typeof client.k.v1.field)['acl.json']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k.v1.field['acl.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKV1FileJsonKey(
  options: Parameters<(typeof client.k.v1)['file.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/file.json', keyArgs] as const
}

export function useGetKV1FileJson<
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['file.json']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client.k.v1)['file.json']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1)['file.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1FileJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1)['file.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1['file.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKV1FileJson<
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['file.json']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client.k.v1)['file.json']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1)['file.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1FileJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1)['file.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1['file.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostKV1FileJsonKey() {
  return ['k', '/k/v1/file.json', 'POST'] as const
}

export function usePostKV1FileJson<
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['file.json']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1)['file.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.k.v1)['file.json']['post']>[0]
      options?: Parameters<(typeof client.k.v1)['file.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKV1FileJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1)['file.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.k.v1)['file.json']['post']>[0]
        options?: Parameters<(typeof client.k.v1)['file.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.k.v1)['file.json']['post']>[0]
            options?: Parameters<(typeof client.k.v1)['file.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k.v1['file.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKV1FormJsonKey(
  options: Parameters<(typeof client.k.v1)['form.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/form.json', keyArgs] as const
}

export function useGetKV1FormJson<
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['form.json']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client.k.v1)['form.json']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1)['form.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1FormJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1)['form.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1['form.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKV1FormJson<
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['form.json']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<Awaited<ReturnType<(typeof client.k.v1)['form.json']['get']>>, { error: null }>['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1)['form.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1FormJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1)['form.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1['form.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostKV1GuestsJsonKey() {
  return ['k', '/k/v1/guests.json', 'POST'] as const
}

export function usePostKV1GuestsJson<
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['guests.json']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1)['guests.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.k.v1)['guests.json']['post']>[0]
      options?: Parameters<(typeof client.k.v1)['guests.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKV1GuestsJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1)['guests.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.k.v1)['guests.json']['post']>[0]
        options?: Parameters<(typeof client.k.v1)['guests.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.k.v1)['guests.json']['post']>[0]
            options?: Parameters<(typeof client.k.v1)['guests.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k.v1['guests.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteKV1GuestsJsonKey() {
  return ['k', '/k/v1/guests.json', 'DELETE'] as const
}

export function useDeleteKV1GuestsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1)['guests.json']['delete']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1)['guests.json']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.k.v1)['guests.json']['delete']>[0]
      options?: Parameters<(typeof client.k.v1)['guests.json']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteKV1GuestsJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1)['guests.json']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.k.v1)['guests.json']['delete']>[0]
        options?: Parameters<(typeof client.k.v1)['guests.json']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.k.v1)['guests.json']['delete']>[0]
            options?: Parameters<(typeof client.k.v1)['guests.json']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k.v1['guests.json'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutKV1PluginJsonKey() {
  return ['k', '/k/v1/plugin.json', 'PUT'] as const
}

export function usePutKV1PluginJson<
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['plugin.json']['put']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1)['plugin.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.k.v1)['plugin.json']['put']>[0]
      options?: Parameters<(typeof client.k.v1)['plugin.json']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKV1PluginJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1)['plugin.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.k.v1)['plugin.json']['put']>[0]
        options?: Parameters<(typeof client.k.v1)['plugin.json']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.k.v1)['plugin.json']['put']>[0]
            options?: Parameters<(typeof client.k.v1)['plugin.json']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k.v1['plugin.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostKV1PluginJsonKey() {
  return ['k', '/k/v1/plugin.json', 'POST'] as const
}

export function usePostKV1PluginJson<
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['plugin.json']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1)['plugin.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.k.v1)['plugin.json']['post']>[0]
      options?: Parameters<(typeof client.k.v1)['plugin.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKV1PluginJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1)['plugin.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.k.v1)['plugin.json']['post']>[0]
        options?: Parameters<(typeof client.k.v1)['plugin.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.k.v1)['plugin.json']['post']>[0]
            options?: Parameters<(typeof client.k.v1)['plugin.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k.v1['plugin.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteKV1PluginJsonKey() {
  return ['k', '/k/v1/plugin.json', 'DELETE'] as const
}

export function useDeleteKV1PluginJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1)['plugin.json']['delete']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1)['plugin.json']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.k.v1)['plugin.json']['delete']>[0]
      options?: Parameters<(typeof client.k.v1)['plugin.json']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteKV1PluginJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1)['plugin.json']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.k.v1)['plugin.json']['delete']>[0]
        options?: Parameters<(typeof client.k.v1)['plugin.json']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.k.v1)['plugin.json']['delete']>[0]
            options?: Parameters<(typeof client.k.v1)['plugin.json']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k.v1['plugin.json'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKV1PluginAppsJsonKey(
  options: Parameters<(typeof client.k.v1.plugin)['apps.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/plugin/apps.json', keyArgs] as const
}

export function useGetKV1PluginAppsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.plugin)['apps.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.plugin)['apps.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.plugin)['apps.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1PluginAppsJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.plugin)['apps.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.plugin['apps.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKV1PluginAppsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.plugin)['apps.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.plugin)['apps.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.plugin)['apps.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1PluginAppsJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.plugin)['apps.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.plugin['apps.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKV1PluginsJsonKey(
  options?: Parameters<(typeof client.k.v1)['plugins.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/plugins.json', keyArgs] as const
}

export function useGetKV1PluginsJson<
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['plugins.json']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1)['plugins.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.k.v1)['plugins.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1PluginsJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1)['plugins.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1['plugins.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKV1PluginsJson<
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['plugins.json']['get']>>['error'], null>,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1)['plugins.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.k.v1)['plugins.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1PluginsJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1)['plugins.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1['plugins.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKV1PluginsRequiredJsonKey(
  options?: Parameters<(typeof client.k.v1.plugins)['required.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/plugins/required.json', keyArgs] as const
}

export function useGetKV1PluginsRequiredJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.plugins)['required.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.plugins)['required.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.k.v1.plugins)['required.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1PluginsRequiredJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.plugins)['required.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.plugins['required.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKV1PluginsRequiredJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.plugins)['required.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.plugins)['required.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.k.v1.plugins)['required.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1PluginsRequiredJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.plugins)['required.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.plugins['required.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostKV1PreviewAppJsonKey() {
  return ['k', '/k/v1/preview/app.json', 'POST'] as const
}

export function usePostKV1PreviewAppJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview)['app.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview)['app.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.k.v1.preview)['app.json']['post']>[0]
      options?: Parameters<(typeof client.k.v1.preview)['app.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKV1PreviewAppJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.preview)['app.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.k.v1.preview)['app.json']['post']>[0]
        options?: Parameters<(typeof client.k.v1.preview)['app.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.k.v1.preview)['app.json']['post']>[0]
            options?: Parameters<(typeof client.k.v1.preview)['app.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k.v1.preview['app.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKV1PreviewAppAclJsonKey(
  options: Parameters<(typeof client.k.v1.preview.app)['acl.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/preview/app/acl.json', keyArgs] as const
}

export function useGetKV1PreviewAppAclJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['acl.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app)['acl.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.preview.app)['acl.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1PreviewAppAclJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.preview.app)['acl.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.preview.app['acl.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKV1PreviewAppAclJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['acl.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app)['acl.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.preview.app)['acl.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1PreviewAppAclJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.preview.app)['acl.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.preview.app['acl.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKV1PreviewAppAclJsonKey() {
  return ['k', '/k/v1/preview/app/acl.json', 'PUT'] as const
}

export function usePutKV1PreviewAppAclJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['acl.json']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app)['acl.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.k.v1.preview.app)['acl.json']['put']>[0]
      options?: Parameters<(typeof client.k.v1.preview.app)['acl.json']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKV1PreviewAppAclJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.preview.app)['acl.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.k.v1.preview.app)['acl.json']['put']>[0]
        options?: Parameters<(typeof client.k.v1.preview.app)['acl.json']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.k.v1.preview.app)['acl.json']['put']>[0]
            options?: Parameters<(typeof client.k.v1.preview.app)['acl.json']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k.v1.preview.app['acl.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKV1PreviewAppActionsJsonKey(
  options: Parameters<(typeof client.k.v1.preview.app)['actions.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/preview/app/actions.json', keyArgs] as const
}

export function useGetKV1PreviewAppActionsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['actions.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app)['actions.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.preview.app)['actions.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1PreviewAppActionsJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.preview.app)['actions.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.preview.app['actions.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKV1PreviewAppActionsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['actions.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app)['actions.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.preview.app)['actions.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1PreviewAppActionsJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.preview.app)['actions.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.preview.app['actions.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKV1PreviewAppActionsJsonKey() {
  return ['k', '/k/v1/preview/app/actions.json', 'PUT'] as const
}

export function usePutKV1PreviewAppActionsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['actions.json']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app)['actions.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.k.v1.preview.app)['actions.json']['put']>[0]
      options?: Parameters<(typeof client.k.v1.preview.app)['actions.json']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKV1PreviewAppActionsJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.preview.app)['actions.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.k.v1.preview.app)['actions.json']['put']>[0]
        options?: Parameters<(typeof client.k.v1.preview.app)['actions.json']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.k.v1.preview.app)['actions.json']['put']>[0]
            options?: Parameters<(typeof client.k.v1.preview.app)['actions.json']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k.v1.preview.app['actions.json'].put(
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

export function getGetKV1PreviewAppAdminNotesJsonKey(
  options: Parameters<(typeof client.k.v1.preview.app)['adminNotes.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/preview/app/adminNotes.json', keyArgs] as const
}

export function useGetKV1PreviewAppAdminNotesJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['adminNotes.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app)['adminNotes.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.preview.app)['adminNotes.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1PreviewAppAdminNotesJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.preview.app)['adminNotes.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.preview.app['adminNotes.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKV1PreviewAppAdminNotesJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['adminNotes.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app)['adminNotes.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.preview.app)['adminNotes.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1PreviewAppAdminNotesJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.preview.app)['adminNotes.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.preview.app['adminNotes.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKV1PreviewAppAdminNotesJsonKey() {
  return ['k', '/k/v1/preview/app/adminNotes.json', 'PUT'] as const
}

export function usePutKV1PreviewAppAdminNotesJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['adminNotes.json']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app)['adminNotes.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.k.v1.preview.app)['adminNotes.json']['put']>[0]
      options?: Parameters<(typeof client.k.v1.preview.app)['adminNotes.json']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKV1PreviewAppAdminNotesJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.preview.app)['adminNotes.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.k.v1.preview.app)['adminNotes.json']['put']>[0]
        options?: Parameters<(typeof client.k.v1.preview.app)['adminNotes.json']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.k.v1.preview.app)['adminNotes.json']['put']>[0]
            options?: Parameters<(typeof client.k.v1.preview.app)['adminNotes.json']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k.v1.preview.app['adminNotes.json'].put(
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

export function getGetKV1PreviewAppCustomizeJsonKey(
  options: Parameters<(typeof client.k.v1.preview.app)['customize.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/preview/app/customize.json', keyArgs] as const
}

export function useGetKV1PreviewAppCustomizeJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['customize.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app)['customize.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.preview.app)['customize.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1PreviewAppCustomizeJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.preview.app)['customize.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.preview.app['customize.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKV1PreviewAppCustomizeJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['customize.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app)['customize.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.preview.app)['customize.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1PreviewAppCustomizeJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.preview.app)['customize.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.preview.app['customize.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKV1PreviewAppCustomizeJsonKey() {
  return ['k', '/k/v1/preview/app/customize.json', 'PUT'] as const
}

export function usePutKV1PreviewAppCustomizeJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['customize.json']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app)['customize.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.k.v1.preview.app)['customize.json']['put']>[0]
      options?: Parameters<(typeof client.k.v1.preview.app)['customize.json']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKV1PreviewAppCustomizeJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.preview.app)['customize.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.k.v1.preview.app)['customize.json']['put']>[0]
        options?: Parameters<(typeof client.k.v1.preview.app)['customize.json']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.k.v1.preview.app)['customize.json']['put']>[0]
            options?: Parameters<(typeof client.k.v1.preview.app)['customize.json']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k.v1.preview.app['customize.json'].put(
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

export function getGetKV1PreviewAppDeployJsonKey(
  options: Parameters<(typeof client.k.v1.preview.app)['deploy.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/preview/app/deploy.json', keyArgs] as const
}

export function useGetKV1PreviewAppDeployJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['deploy.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app)['deploy.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.preview.app)['deploy.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1PreviewAppDeployJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.preview.app)['deploy.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.preview.app['deploy.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKV1PreviewAppDeployJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['deploy.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app)['deploy.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.preview.app)['deploy.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1PreviewAppDeployJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.preview.app)['deploy.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.preview.app['deploy.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostKV1PreviewAppDeployJsonKey() {
  return ['k', '/k/v1/preview/app/deploy.json', 'POST'] as const
}

export function usePostKV1PreviewAppDeployJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['deploy.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app)['deploy.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.k.v1.preview.app)['deploy.json']['post']>[0]
      options?: Parameters<(typeof client.k.v1.preview.app)['deploy.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKV1PreviewAppDeployJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.preview.app)['deploy.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.k.v1.preview.app)['deploy.json']['post']>[0]
        options?: Parameters<(typeof client.k.v1.preview.app)['deploy.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.k.v1.preview.app)['deploy.json']['post']>[0]
            options?: Parameters<(typeof client.k.v1.preview.app)['deploy.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k.v1.preview.app['deploy.json'].post(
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

export function getGetKV1PreviewAppFormFieldsJsonKey(
  options: Parameters<(typeof client.k.v1.preview.app.form)['fields.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/preview/app/form/fields.json', keyArgs] as const
}

export function useGetKV1PreviewAppFormFieldsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app.form)['fields.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app.form)['fields.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.preview.app.form)['fields.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1PreviewAppFormFieldsJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.preview.app.form)['fields.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.preview.app.form['fields.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKV1PreviewAppFormFieldsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app.form)['fields.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app.form)['fields.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.preview.app.form)['fields.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1PreviewAppFormFieldsJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.preview.app.form)['fields.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.preview.app.form['fields.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKV1PreviewAppFormFieldsJsonKey() {
  return ['k', '/k/v1/preview/app/form/fields.json', 'PUT'] as const
}

export function usePutKV1PreviewAppFormFieldsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app.form)['fields.json']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app.form)['fields.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.k.v1.preview.app.form)['fields.json']['put']>[0]
      options?: Parameters<(typeof client.k.v1.preview.app.form)['fields.json']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKV1PreviewAppFormFieldsJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.preview.app.form)['fields.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.k.v1.preview.app.form)['fields.json']['put']>[0]
        options?: Parameters<(typeof client.k.v1.preview.app.form)['fields.json']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.k.v1.preview.app.form)['fields.json']['put']>[0]
            options?: Parameters<(typeof client.k.v1.preview.app.form)['fields.json']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k.v1.preview.app.form['fields.json'].put(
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

export function getPostKV1PreviewAppFormFieldsJsonKey() {
  return ['k', '/k/v1/preview/app/form/fields.json', 'POST'] as const
}

export function usePostKV1PreviewAppFormFieldsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app.form)['fields.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app.form)['fields.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.k.v1.preview.app.form)['fields.json']['post']>[0]
      options?: Parameters<(typeof client.k.v1.preview.app.form)['fields.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKV1PreviewAppFormFieldsJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.preview.app.form)['fields.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.k.v1.preview.app.form)['fields.json']['post']>[0]
        options?: Parameters<(typeof client.k.v1.preview.app.form)['fields.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.k.v1.preview.app.form)['fields.json']['post']>[0]
            options?: Parameters<(typeof client.k.v1.preview.app.form)['fields.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k.v1.preview.app.form['fields.json'].post(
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

export function getDeleteKV1PreviewAppFormFieldsJsonKey() {
  return ['k', '/k/v1/preview/app/form/fields.json', 'DELETE'] as const
}

export function useDeleteKV1PreviewAppFormFieldsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app.form)['fields.json']['delete']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app.form)['fields.json']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.k.v1.preview.app.form)['fields.json']['delete']>[0]
      options?: Parameters<(typeof client.k.v1.preview.app.form)['fields.json']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteKV1PreviewAppFormFieldsJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.preview.app.form)['fields.json']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.k.v1.preview.app.form)['fields.json']['delete']>[0]
        options?: Parameters<(typeof client.k.v1.preview.app.form)['fields.json']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.k.v1.preview.app.form)['fields.json']['delete']>[0]
            options?: Parameters<(typeof client.k.v1.preview.app.form)['fields.json']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k.v1.preview.app.form['fields.json'].delete(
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

export function getGetKV1PreviewAppFormLayoutJsonKey(
  options: Parameters<(typeof client.k.v1.preview.app.form)['layout.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/preview/app/form/layout.json', keyArgs] as const
}

export function useGetKV1PreviewAppFormLayoutJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app.form)['layout.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app.form)['layout.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.preview.app.form)['layout.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1PreviewAppFormLayoutJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.preview.app.form)['layout.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.preview.app.form['layout.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKV1PreviewAppFormLayoutJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app.form)['layout.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app.form)['layout.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.preview.app.form)['layout.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1PreviewAppFormLayoutJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.preview.app.form)['layout.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.preview.app.form['layout.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKV1PreviewAppFormLayoutJsonKey() {
  return ['k', '/k/v1/preview/app/form/layout.json', 'PUT'] as const
}

export function usePutKV1PreviewAppFormLayoutJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app.form)['layout.json']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app.form)['layout.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.k.v1.preview.app.form)['layout.json']['put']>[0]
      options?: Parameters<(typeof client.k.v1.preview.app.form)['layout.json']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKV1PreviewAppFormLayoutJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.preview.app.form)['layout.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.k.v1.preview.app.form)['layout.json']['put']>[0]
        options?: Parameters<(typeof client.k.v1.preview.app.form)['layout.json']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.k.v1.preview.app.form)['layout.json']['put']>[0]
            options?: Parameters<(typeof client.k.v1.preview.app.form)['layout.json']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k.v1.preview.app.form['layout.json'].put(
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

export function getGetKV1PreviewAppNotificationsGeneralJsonKey(
  options: Parameters<(typeof client.k.v1.preview.app.notifications)['general.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/preview/app/notifications/general.json', keyArgs] as const
}

export function useGetKV1PreviewAppNotificationsGeneralJson<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.k.v1.preview.app.notifications)['general.json']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app.notifications)['general.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.preview.app.notifications)['general.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1PreviewAppNotificationsGeneralJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.preview.app.notifications)['general.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.k.v1.preview.app.notifications['general.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKV1PreviewAppNotificationsGeneralJson<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.k.v1.preview.app.notifications)['general.json']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app.notifications)['general.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.preview.app.notifications)['general.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1PreviewAppNotificationsGeneralJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.preview.app.notifications)['general.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.k.v1.preview.app.notifications['general.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKV1PreviewAppNotificationsGeneralJsonKey() {
  return ['k', '/k/v1/preview/app/notifications/general.json', 'PUT'] as const
}

export function usePutKV1PreviewAppNotificationsGeneralJson<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.k.v1.preview.app.notifications)['general.json']['put']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app.notifications)['general.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.k.v1.preview.app.notifications)['general.json']['put']>[0]
      options?: Parameters<(typeof client.k.v1.preview.app.notifications)['general.json']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKV1PreviewAppNotificationsGeneralJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.preview.app.notifications)['general.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.k.v1.preview.app.notifications)['general.json']['put']>[0]
        options?: Parameters<
          (typeof client.k.v1.preview.app.notifications)['general.json']['put']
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
              (typeof client.k.v1.preview.app.notifications)['general.json']['put']
            >[0]
            options?: Parameters<
              (typeof client.k.v1.preview.app.notifications)['general.json']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.k.v1.preview.app.notifications['general.json'].put(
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

export function getGetKV1PreviewAppNotificationsPerRecordJsonKey(
  options: Parameters<(typeof client.k.v1.preview.app.notifications)['perRecord.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/preview/app/notifications/perRecord.json', keyArgs] as const
}

export function useGetKV1PreviewAppNotificationsPerRecordJson<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.k.v1.preview.app.notifications)['perRecord.json']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app.notifications)['perRecord.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.preview.app.notifications)['perRecord.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1PreviewAppNotificationsPerRecordJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<
          ReturnType<(typeof client.k.v1.preview.app.notifications)['perRecord.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.k.v1.preview.app.notifications['perRecord.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKV1PreviewAppNotificationsPerRecordJson<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.k.v1.preview.app.notifications)['perRecord.json']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app.notifications)['perRecord.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.preview.app.notifications)['perRecord.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1PreviewAppNotificationsPerRecordJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<
          ReturnType<(typeof client.k.v1.preview.app.notifications)['perRecord.json']['get']>
        >,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.k.v1.preview.app.notifications['perRecord.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKV1PreviewAppNotificationsPerRecordJsonKey() {
  return ['k', '/k/v1/preview/app/notifications/perRecord.json', 'PUT'] as const
}

export function usePutKV1PreviewAppNotificationsPerRecordJson<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.k.v1.preview.app.notifications)['perRecord.json']['put']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app.notifications)['perRecord.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.k.v1.preview.app.notifications)['perRecord.json']['put']>[0]
      options?: Parameters<
        (typeof client.k.v1.preview.app.notifications)['perRecord.json']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKV1PreviewAppNotificationsPerRecordJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<
          ReturnType<(typeof client.k.v1.preview.app.notifications)['perRecord.json']['put']>
        >,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.k.v1.preview.app.notifications)['perRecord.json']['put']>[0]
        options?: Parameters<
          (typeof client.k.v1.preview.app.notifications)['perRecord.json']['put']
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
              (typeof client.k.v1.preview.app.notifications)['perRecord.json']['put']
            >[0]
            options?: Parameters<
              (typeof client.k.v1.preview.app.notifications)['perRecord.json']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.k.v1.preview.app.notifications['perRecord.json'].put(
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

export function getGetKV1PreviewAppNotificationsReminderJsonKey(
  options: Parameters<(typeof client.k.v1.preview.app.notifications)['reminder.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/preview/app/notifications/reminder.json', keyArgs] as const
}

export function useGetKV1PreviewAppNotificationsReminderJson<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.k.v1.preview.app.notifications)['reminder.json']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app.notifications)['reminder.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.preview.app.notifications)['reminder.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1PreviewAppNotificationsReminderJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.preview.app.notifications)['reminder.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.k.v1.preview.app.notifications['reminder.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKV1PreviewAppNotificationsReminderJson<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.k.v1.preview.app.notifications)['reminder.json']['get']>
    >['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app.notifications)['reminder.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.preview.app.notifications)['reminder.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1PreviewAppNotificationsReminderJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.preview.app.notifications)['reminder.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } =
          await client.k.v1.preview.app.notifications['reminder.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKV1PreviewAppNotificationsReminderJsonKey() {
  return ['k', '/k/v1/preview/app/notifications/reminder.json', 'PUT'] as const
}

export function usePutKV1PreviewAppNotificationsReminderJson<
  TError = Exclude<
    Awaited<
      ReturnType<(typeof client.k.v1.preview.app.notifications)['reminder.json']['put']>
    >['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app.notifications)['reminder.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.k.v1.preview.app.notifications)['reminder.json']['put']>[0]
      options?: Parameters<
        (typeof client.k.v1.preview.app.notifications)['reminder.json']['put']
      >[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKV1PreviewAppNotificationsReminderJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.preview.app.notifications)['reminder.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.k.v1.preview.app.notifications)['reminder.json']['put']>[0]
        options?: Parameters<
          (typeof client.k.v1.preview.app.notifications)['reminder.json']['put']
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
              (typeof client.k.v1.preview.app.notifications)['reminder.json']['put']
            >[0]
            options?: Parameters<
              (typeof client.k.v1.preview.app.notifications)['reminder.json']['put']
            >[1]
          }
        },
      ) => {
        const { data, error } = await client.k.v1.preview.app.notifications['reminder.json'].put(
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

export function getGetKV1PreviewAppPluginsJsonKey(
  options: Parameters<(typeof client.k.v1.preview.app)['plugins.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/preview/app/plugins.json', keyArgs] as const
}

export function useGetKV1PreviewAppPluginsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['plugins.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app)['plugins.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.preview.app)['plugins.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1PreviewAppPluginsJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.preview.app)['plugins.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.preview.app['plugins.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKV1PreviewAppPluginsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['plugins.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app)['plugins.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.preview.app)['plugins.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1PreviewAppPluginsJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.preview.app)['plugins.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.preview.app['plugins.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostKV1PreviewAppPluginsJsonKey() {
  return ['k', '/k/v1/preview/app/plugins.json', 'POST'] as const
}

export function usePostKV1PreviewAppPluginsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['plugins.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app)['plugins.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.k.v1.preview.app)['plugins.json']['post']>[0]
      options?: Parameters<(typeof client.k.v1.preview.app)['plugins.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKV1PreviewAppPluginsJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.preview.app)['plugins.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.k.v1.preview.app)['plugins.json']['post']>[0]
        options?: Parameters<(typeof client.k.v1.preview.app)['plugins.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.k.v1.preview.app)['plugins.json']['post']>[0]
            options?: Parameters<(typeof client.k.v1.preview.app)['plugins.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k.v1.preview.app['plugins.json'].post(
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

export function getGetKV1PreviewAppReportsJsonKey(
  options: Parameters<(typeof client.k.v1.preview.app)['reports.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/preview/app/reports.json', keyArgs] as const
}

export function useGetKV1PreviewAppReportsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['reports.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app)['reports.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.preview.app)['reports.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1PreviewAppReportsJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.preview.app)['reports.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.preview.app['reports.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKV1PreviewAppReportsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['reports.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app)['reports.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.preview.app)['reports.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1PreviewAppReportsJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.preview.app)['reports.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.preview.app['reports.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKV1PreviewAppReportsJsonKey() {
  return ['k', '/k/v1/preview/app/reports.json', 'PUT'] as const
}

export function usePutKV1PreviewAppReportsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['reports.json']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app)['reports.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.k.v1.preview.app)['reports.json']['put']>[0]
      options?: Parameters<(typeof client.k.v1.preview.app)['reports.json']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKV1PreviewAppReportsJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.preview.app)['reports.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.k.v1.preview.app)['reports.json']['put']>[0]
        options?: Parameters<(typeof client.k.v1.preview.app)['reports.json']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.k.v1.preview.app)['reports.json']['put']>[0]
            options?: Parameters<(typeof client.k.v1.preview.app)['reports.json']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k.v1.preview.app['reports.json'].put(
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

export function getGetKV1PreviewAppSettingsJsonKey(
  options: Parameters<(typeof client.k.v1.preview.app)['settings.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/preview/app/settings.json', keyArgs] as const
}

export function useGetKV1PreviewAppSettingsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['settings.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app)['settings.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.preview.app)['settings.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1PreviewAppSettingsJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.preview.app)['settings.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.preview.app['settings.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKV1PreviewAppSettingsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['settings.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app)['settings.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.preview.app)['settings.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1PreviewAppSettingsJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.preview.app)['settings.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.preview.app['settings.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKV1PreviewAppSettingsJsonKey() {
  return ['k', '/k/v1/preview/app/settings.json', 'PUT'] as const
}

export function usePutKV1PreviewAppSettingsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['settings.json']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app)['settings.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.k.v1.preview.app)['settings.json']['put']>[0]
      options?: Parameters<(typeof client.k.v1.preview.app)['settings.json']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKV1PreviewAppSettingsJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.preview.app)['settings.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.k.v1.preview.app)['settings.json']['put']>[0]
        options?: Parameters<(typeof client.k.v1.preview.app)['settings.json']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.k.v1.preview.app)['settings.json']['put']>[0]
            options?: Parameters<(typeof client.k.v1.preview.app)['settings.json']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k.v1.preview.app['settings.json'].put(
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

export function getGetKV1PreviewAppStatusJsonKey(
  options: Parameters<(typeof client.k.v1.preview.app)['status.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/preview/app/status.json', keyArgs] as const
}

export function useGetKV1PreviewAppStatusJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['status.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app)['status.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.preview.app)['status.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1PreviewAppStatusJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.preview.app)['status.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.preview.app['status.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKV1PreviewAppStatusJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['status.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app)['status.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.preview.app)['status.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1PreviewAppStatusJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.preview.app)['status.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.preview.app['status.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKV1PreviewAppStatusJsonKey() {
  return ['k', '/k/v1/preview/app/status.json', 'PUT'] as const
}

export function usePutKV1PreviewAppStatusJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['status.json']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app)['status.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.k.v1.preview.app)['status.json']['put']>[0]
      options?: Parameters<(typeof client.k.v1.preview.app)['status.json']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKV1PreviewAppStatusJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.preview.app)['status.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.k.v1.preview.app)['status.json']['put']>[0]
        options?: Parameters<(typeof client.k.v1.preview.app)['status.json']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.k.v1.preview.app)['status.json']['put']>[0]
            options?: Parameters<(typeof client.k.v1.preview.app)['status.json']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k.v1.preview.app['status.json'].put(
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

export function getGetKV1PreviewAppViewsJsonKey(
  options: Parameters<(typeof client.k.v1.preview.app)['views.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/preview/app/views.json', keyArgs] as const
}

export function useGetKV1PreviewAppViewsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['views.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app)['views.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.preview.app)['views.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1PreviewAppViewsJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.preview.app)['views.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.preview.app['views.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKV1PreviewAppViewsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['views.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app)['views.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.preview.app)['views.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1PreviewAppViewsJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.preview.app)['views.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.preview.app['views.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKV1PreviewAppViewsJsonKey() {
  return ['k', '/k/v1/preview/app/views.json', 'PUT'] as const
}

export function usePutKV1PreviewAppViewsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.app)['views.json']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.app)['views.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.k.v1.preview.app)['views.json']['put']>[0]
      options?: Parameters<(typeof client.k.v1.preview.app)['views.json']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKV1PreviewAppViewsJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.preview.app)['views.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.k.v1.preview.app)['views.json']['put']>[0]
        options?: Parameters<(typeof client.k.v1.preview.app)['views.json']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.k.v1.preview.app)['views.json']['put']>[0]
            options?: Parameters<(typeof client.k.v1.preview.app)['views.json']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k.v1.preview.app['views.json'].put(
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

export function getGetKV1PreviewFieldAclJsonKey(
  options: Parameters<(typeof client.k.v1.preview.field)['acl.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/preview/field/acl.json', keyArgs] as const
}

export function useGetKV1PreviewFieldAclJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.field)['acl.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.field)['acl.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.preview.field)['acl.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1PreviewFieldAclJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.preview.field)['acl.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.preview.field['acl.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKV1PreviewFieldAclJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.field)['acl.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.field)['acl.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.preview.field)['acl.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1PreviewFieldAclJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.preview.field)['acl.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.preview.field['acl.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKV1PreviewFieldAclJsonKey() {
  return ['k', '/k/v1/preview/field/acl.json', 'PUT'] as const
}

export function usePutKV1PreviewFieldAclJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.field)['acl.json']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.field)['acl.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.k.v1.preview.field)['acl.json']['put']>[0]
      options?: Parameters<(typeof client.k.v1.preview.field)['acl.json']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKV1PreviewFieldAclJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.preview.field)['acl.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.k.v1.preview.field)['acl.json']['put']>[0]
        options?: Parameters<(typeof client.k.v1.preview.field)['acl.json']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.k.v1.preview.field)['acl.json']['put']>[0]
            options?: Parameters<(typeof client.k.v1.preview.field)['acl.json']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k.v1.preview.field['acl.json'].put(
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

export function getGetKV1PreviewFormJsonKey(
  options: Parameters<(typeof client.k.v1.preview)['form.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/preview/form.json', keyArgs] as const
}

export function useGetKV1PreviewFormJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview)['form.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview)['form.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.preview)['form.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1PreviewFormJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.preview)['form.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.preview['form.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKV1PreviewFormJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview)['form.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview)['form.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.preview)['form.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1PreviewFormJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.preview)['form.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.preview['form.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKV1PreviewRecordAclJsonKey(
  options: Parameters<(typeof client.k.v1.preview.record)['acl.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/preview/record/acl.json', keyArgs] as const
}

export function useGetKV1PreviewRecordAclJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.record)['acl.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.record)['acl.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.preview.record)['acl.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1PreviewRecordAclJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.preview.record)['acl.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.preview.record['acl.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKV1PreviewRecordAclJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.record)['acl.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.record)['acl.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.preview.record)['acl.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1PreviewRecordAclJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.preview.record)['acl.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.preview.record['acl.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKV1PreviewRecordAclJsonKey() {
  return ['k', '/k/v1/preview/record/acl.json', 'PUT'] as const
}

export function usePutKV1PreviewRecordAclJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.preview.record)['acl.json']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.preview.record)['acl.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.k.v1.preview.record)['acl.json']['put']>[0]
      options?: Parameters<(typeof client.k.v1.preview.record)['acl.json']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKV1PreviewRecordAclJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.preview.record)['acl.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.k.v1.preview.record)['acl.json']['put']>[0]
        options?: Parameters<(typeof client.k.v1.preview.record)['acl.json']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.k.v1.preview.record)['acl.json']['put']>[0]
            options?: Parameters<(typeof client.k.v1.preview.record)['acl.json']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k.v1.preview.record['acl.json'].put(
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

export function getGetKV1RecordJsonKey(
  options: Parameters<(typeof client.k.v1)['record.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/record.json', keyArgs] as const
}

export function useGetKV1RecordJson<
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['record.json']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1)['record.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1)['record.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1RecordJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1)['record.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1['record.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKV1RecordJson<
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['record.json']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1)['record.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1)['record.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1RecordJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1)['record.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1['record.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKV1RecordJsonKey() {
  return ['k', '/k/v1/record.json', 'PUT'] as const
}

export function usePutKV1RecordJson<
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['record.json']['put']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1)['record.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.k.v1)['record.json']['put']>[0]
      options?: Parameters<(typeof client.k.v1)['record.json']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKV1RecordJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1)['record.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.k.v1)['record.json']['put']>[0]
        options?: Parameters<(typeof client.k.v1)['record.json']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.k.v1)['record.json']['put']>[0]
            options?: Parameters<(typeof client.k.v1)['record.json']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k.v1['record.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostKV1RecordJsonKey() {
  return ['k', '/k/v1/record.json', 'POST'] as const
}

export function usePostKV1RecordJson<
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['record.json']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1)['record.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.k.v1)['record.json']['post']>[0]
      options?: Parameters<(typeof client.k.v1)['record.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKV1RecordJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1)['record.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.k.v1)['record.json']['post']>[0]
        options?: Parameters<(typeof client.k.v1)['record.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.k.v1)['record.json']['post']>[0]
            options?: Parameters<(typeof client.k.v1)['record.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k.v1['record.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKV1RecordAclJsonKey(
  options: Parameters<(typeof client.k.v1.record)['acl.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/record/acl.json', keyArgs] as const
}

export function useGetKV1RecordAclJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.record)['acl.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.record)['acl.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.record)['acl.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1RecordAclJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.record)['acl.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.record['acl.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKV1RecordAclJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.record)['acl.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.record)['acl.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.record)['acl.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1RecordAclJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.record)['acl.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.record['acl.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKV1RecordAclJsonKey() {
  return ['k', '/k/v1/record/acl.json', 'PUT'] as const
}

export function usePutKV1RecordAclJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.record)['acl.json']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.record)['acl.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.k.v1.record)['acl.json']['put']>[0]
      options?: Parameters<(typeof client.k.v1.record)['acl.json']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKV1RecordAclJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.record)['acl.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.k.v1.record)['acl.json']['put']>[0]
        options?: Parameters<(typeof client.k.v1.record)['acl.json']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.k.v1.record)['acl.json']['put']>[0]
            options?: Parameters<(typeof client.k.v1.record)['acl.json']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k.v1.record['acl.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutKV1RecordAssigneesJsonKey() {
  return ['k', '/k/v1/record/assignees.json', 'PUT'] as const
}

export function usePutKV1RecordAssigneesJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.record)['assignees.json']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.record)['assignees.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.k.v1.record)['assignees.json']['put']>[0]
      options?: Parameters<(typeof client.k.v1.record)['assignees.json']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKV1RecordAssigneesJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.record)['assignees.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.k.v1.record)['assignees.json']['put']>[0]
        options?: Parameters<(typeof client.k.v1.record)['assignees.json']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.k.v1.record)['assignees.json']['put']>[0]
            options?: Parameters<(typeof client.k.v1.record)['assignees.json']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k.v1.record['assignees.json'].put(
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

export function getPostKV1RecordAsyncTokenJsonKey() {
  return ['k', '/k/v1/record/async/token.json', 'POST'] as const
}

export function usePostKV1RecordAsyncTokenJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.record.async)['token.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.record.async)['token.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.k.v1.record.async)['token.json']['post']>[0]
      options?: Parameters<(typeof client.k.v1.record.async)['token.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKV1RecordAsyncTokenJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.record.async)['token.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.k.v1.record.async)['token.json']['post']>[0]
        options?: Parameters<(typeof client.k.v1.record.async)['token.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.k.v1.record.async)['token.json']['post']>[0]
            options?: Parameters<(typeof client.k.v1.record.async)['token.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k.v1.record.async['token.json'].post(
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

export function getPostKV1RecordCommentJsonKey() {
  return ['k', '/k/v1/record/comment.json', 'POST'] as const
}

export function usePostKV1RecordCommentJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.record)['comment.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.record)['comment.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.k.v1.record)['comment.json']['post']>[0]
      options?: Parameters<(typeof client.k.v1.record)['comment.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKV1RecordCommentJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.record)['comment.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.k.v1.record)['comment.json']['post']>[0]
        options?: Parameters<(typeof client.k.v1.record)['comment.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.k.v1.record)['comment.json']['post']>[0]
            options?: Parameters<(typeof client.k.v1.record)['comment.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k.v1.record['comment.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteKV1RecordCommentJsonKey() {
  return ['k', '/k/v1/record/comment.json', 'DELETE'] as const
}

export function useDeleteKV1RecordCommentJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.record)['comment.json']['delete']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.record)['comment.json']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.k.v1.record)['comment.json']['delete']>[0]
      options?: Parameters<(typeof client.k.v1.record)['comment.json']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteKV1RecordCommentJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.record)['comment.json']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.k.v1.record)['comment.json']['delete']>[0]
        options?: Parameters<(typeof client.k.v1.record)['comment.json']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.k.v1.record)['comment.json']['delete']>[0]
            options?: Parameters<(typeof client.k.v1.record)['comment.json']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k.v1.record['comment.json'].delete(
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

export function getGetKV1RecordCommentsJsonKey(
  options: Parameters<(typeof client.k.v1.record)['comments.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/record/comments.json', keyArgs] as const
}

export function useGetKV1RecordCommentsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.record)['comments.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.record)['comments.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.record)['comments.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1RecordCommentsJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.record)['comments.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.record['comments.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKV1RecordCommentsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.record)['comments.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.record)['comments.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.record)['comments.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1RecordCommentsJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.record)['comments.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.record['comments.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKV1RecordStatusJsonKey() {
  return ['k', '/k/v1/record/status.json', 'PUT'] as const
}

export function usePutKV1RecordStatusJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.record)['status.json']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.record)['status.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.k.v1.record)['status.json']['put']>[0]
      options?: Parameters<(typeof client.k.v1.record)['status.json']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKV1RecordStatusJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.record)['status.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.k.v1.record)['status.json']['put']>[0]
        options?: Parameters<(typeof client.k.v1.record)['status.json']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.k.v1.record)['status.json']['put']>[0]
            options?: Parameters<(typeof client.k.v1.record)['status.json']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k.v1.record['status.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKV1RecordsJsonKey(
  options: Parameters<(typeof client.k.v1)['records.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/records.json', keyArgs] as const
}

export function useGetKV1RecordsJson<
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['records.json']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1)['records.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1)['records.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1RecordsJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1)['records.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1['records.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKV1RecordsJson<
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['records.json']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1)['records.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1)['records.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1RecordsJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1)['records.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1['records.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKV1RecordsJsonKey() {
  return ['k', '/k/v1/records.json', 'PUT'] as const
}

export function usePutKV1RecordsJson<
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['records.json']['put']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1)['records.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.k.v1)['records.json']['put']>[0]
      options?: Parameters<(typeof client.k.v1)['records.json']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKV1RecordsJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1)['records.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.k.v1)['records.json']['put']>[0]
        options?: Parameters<(typeof client.k.v1)['records.json']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.k.v1)['records.json']['put']>[0]
            options?: Parameters<(typeof client.k.v1)['records.json']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k.v1['records.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostKV1RecordsJsonKey() {
  return ['k', '/k/v1/records.json', 'POST'] as const
}

export function usePostKV1RecordsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1)['records.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1)['records.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.k.v1)['records.json']['post']>[0]
      options?: Parameters<(typeof client.k.v1)['records.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKV1RecordsJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1)['records.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.k.v1)['records.json']['post']>[0]
        options?: Parameters<(typeof client.k.v1)['records.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.k.v1)['records.json']['post']>[0]
            options?: Parameters<(typeof client.k.v1)['records.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k.v1['records.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteKV1RecordsJsonKey() {
  return ['k', '/k/v1/records.json', 'DELETE'] as const
}

export function useDeleteKV1RecordsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1)['records.json']['delete']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1)['records.json']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.k.v1)['records.json']['delete']>[0]
      options?: Parameters<(typeof client.k.v1)['records.json']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteKV1RecordsJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1)['records.json']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.k.v1)['records.json']['delete']>[0]
        options?: Parameters<(typeof client.k.v1)['records.json']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.k.v1)['records.json']['delete']>[0]
            options?: Parameters<(typeof client.k.v1)['records.json']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k.v1['records.json'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKV1RecordsAclEvaluateJsonKey(
  options: Parameters<(typeof client.k.v1.records.acl)['evaluate.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/records/acl/evaluate.json', keyArgs] as const
}

export function useGetKV1RecordsAclEvaluateJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.records.acl)['evaluate.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.records.acl)['evaluate.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.records.acl)['evaluate.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1RecordsAclEvaluateJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.records.acl)['evaluate.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.records.acl['evaluate.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKV1RecordsAclEvaluateJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.records.acl)['evaluate.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.records.acl)['evaluate.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.records.acl)['evaluate.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1RecordsAclEvaluateJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.records.acl)['evaluate.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.records.acl['evaluate.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getGetKV1RecordsCursorJsonKey(
  options: Parameters<(typeof client.k.v1.records)['cursor.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/records/cursor.json', keyArgs] as const
}

export function useGetKV1RecordsCursorJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.records)['cursor.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.records)['cursor.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.records)['cursor.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1RecordsCursorJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.records)['cursor.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.records['cursor.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKV1RecordsCursorJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.records)['cursor.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.records)['cursor.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.records)['cursor.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1RecordsCursorJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.records)['cursor.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.records['cursor.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostKV1RecordsCursorJsonKey() {
  return ['k', '/k/v1/records/cursor.json', 'POST'] as const
}

export function usePostKV1RecordsCursorJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.records)['cursor.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.records)['cursor.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.k.v1.records)['cursor.json']['post']>[0]
      options?: Parameters<(typeof client.k.v1.records)['cursor.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKV1RecordsCursorJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.records)['cursor.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.k.v1.records)['cursor.json']['post']>[0]
        options?: Parameters<(typeof client.k.v1.records)['cursor.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.k.v1.records)['cursor.json']['post']>[0]
            options?: Parameters<(typeof client.k.v1.records)['cursor.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k.v1.records['cursor.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteKV1RecordsCursorJsonKey() {
  return ['k', '/k/v1/records/cursor.json', 'DELETE'] as const
}

export function useDeleteKV1RecordsCursorJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.records)['cursor.json']['delete']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.records)['cursor.json']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.k.v1.records)['cursor.json']['delete']>[0]
      options?: Parameters<(typeof client.k.v1.records)['cursor.json']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteKV1RecordsCursorJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.records)['cursor.json']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.k.v1.records)['cursor.json']['delete']>[0]
        options?: Parameters<(typeof client.k.v1.records)['cursor.json']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.k.v1.records)['cursor.json']['delete']>[0]
            options?: Parameters<(typeof client.k.v1.records)['cursor.json']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k.v1.records['cursor.json'].delete(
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

export function getPutKV1RecordsStatusJsonKey() {
  return ['k', '/k/v1/records/status.json', 'PUT'] as const
}

export function usePutKV1RecordsStatusJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.records)['status.json']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.records)['status.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.k.v1.records)['status.json']['put']>[0]
      options?: Parameters<(typeof client.k.v1.records)['status.json']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKV1RecordsStatusJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.records)['status.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.k.v1.records)['status.json']['put']>[0]
        options?: Parameters<(typeof client.k.v1.records)['status.json']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.k.v1.records)['status.json']['put']>[0]
            options?: Parameters<(typeof client.k.v1.records)['status.json']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k.v1.records['status.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostKV1SearchJsonKey() {
  return ['k', '/k/v1/search.json', 'POST'] as const
}

export function usePostKV1SearchJson<
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['search.json']['post']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1)['search.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.k.v1)['search.json']['post']>[0]
      options?: Parameters<(typeof client.k.v1)['search.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKV1SearchJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1)['search.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.k.v1)['search.json']['post']>[0]
        options?: Parameters<(typeof client.k.v1)['search.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.k.v1)['search.json']['post']>[0]
            options?: Parameters<(typeof client.k.v1)['search.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k.v1['search.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKV1SpaceJsonKey(
  options: Parameters<(typeof client.k.v1)['space.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/space.json', keyArgs] as const
}

export function useGetKV1SpaceJson<
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['space.json']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1)['space.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1)['space.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1SpaceJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1)['space.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1['space.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKV1SpaceJson<
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['space.json']['get']>>['error'], null>,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1)['space.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1)['space.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1SpaceJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1)['space.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1['space.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKV1SpaceJsonKey() {
  return ['k', '/k/v1/space.json', 'PUT'] as const
}

export function usePutKV1SpaceJson<
  TError = Exclude<Awaited<ReturnType<(typeof client.k.v1)['space.json']['put']>>['error'], null>,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1)['space.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.k.v1)['space.json']['put']>[0]
      options?: Parameters<(typeof client.k.v1)['space.json']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKV1SpaceJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1)['space.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.k.v1)['space.json']['put']>[0]
        options?: Parameters<(typeof client.k.v1)['space.json']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.k.v1)['space.json']['put']>[0]
            options?: Parameters<(typeof client.k.v1)['space.json']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k.v1['space.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getDeleteKV1SpaceJsonKey() {
  return ['k', '/k/v1/space.json', 'DELETE'] as const
}

export function useDeleteKV1SpaceJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1)['space.json']['delete']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1)['space.json']['delete']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.k.v1)['space.json']['delete']>[0]
      options?: Parameters<(typeof client.k.v1)['space.json']['delete']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getDeleteKV1SpaceJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1)['space.json']['delete']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.k.v1)['space.json']['delete']>[0]
        options?: Parameters<(typeof client.k.v1)['space.json']['delete']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.k.v1)['space.json']['delete']>[0]
            options?: Parameters<(typeof client.k.v1)['space.json']['delete']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k.v1['space.json'].delete(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutKV1SpaceBodyJsonKey() {
  return ['k', '/k/v1/space/body.json', 'PUT'] as const
}

export function usePutKV1SpaceBodyJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.space)['body.json']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.space)['body.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.k.v1.space)['body.json']['put']>[0]
      options?: Parameters<(typeof client.k.v1.space)['body.json']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKV1SpaceBodyJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.space)['body.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.k.v1.space)['body.json']['put']>[0]
        options?: Parameters<(typeof client.k.v1.space)['body.json']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.k.v1.space)['body.json']['put']>[0]
            options?: Parameters<(typeof client.k.v1.space)['body.json']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k.v1.space['body.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getGetKV1SpaceMembersJsonKey(
  options: Parameters<(typeof client.k.v1.space)['members.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/space/members.json', keyArgs] as const
}

export function useGetKV1SpaceMembersJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.space)['members.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.space)['members.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.space)['members.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1SpaceMembersJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.space)['members.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.space['members.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKV1SpaceMembersJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.space)['members.json']['get']>>['error'],
    null
  >,
>(options: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.space)['members.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options: Parameters<(typeof client.k.v1.space)['members.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1SpaceMembersJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.space)['members.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.space['members.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPutKV1SpaceMembersJsonKey() {
  return ['k', '/k/v1/space/members.json', 'PUT'] as const
}

export function usePutKV1SpaceMembersJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.space)['members.json']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.space)['members.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.k.v1.space)['members.json']['put']>[0]
      options?: Parameters<(typeof client.k.v1.space)['members.json']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKV1SpaceMembersJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.space)['members.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.k.v1.space)['members.json']['put']>[0]
        options?: Parameters<(typeof client.k.v1.space)['members.json']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.k.v1.space)['members.json']['put']>[0]
            options?: Parameters<(typeof client.k.v1.space)['members.json']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k.v1.space['members.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPutKV1SpaceThreadJsonKey() {
  return ['k', '/k/v1/space/thread.json', 'PUT'] as const
}

export function usePutKV1SpaceThreadJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.space)['thread.json']['put']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.space)['thread.json']['put']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.k.v1.space)['thread.json']['put']>[0]
      options?: Parameters<(typeof client.k.v1.space)['thread.json']['put']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPutKV1SpaceThreadJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.space)['thread.json']['put']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.k.v1.space)['thread.json']['put']>[0]
        options?: Parameters<(typeof client.k.v1.space)['thread.json']['put']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.k.v1.space)['thread.json']['put']>[0]
            options?: Parameters<(typeof client.k.v1.space)['thread.json']['put']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k.v1.space['thread.json'].put(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostKV1SpaceThreadJsonKey() {
  return ['k', '/k/v1/space/thread.json', 'POST'] as const
}

export function usePostKV1SpaceThreadJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.space)['thread.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.space)['thread.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.k.v1.space)['thread.json']['post']>[0]
      options?: Parameters<(typeof client.k.v1.space)['thread.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKV1SpaceThreadJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.space)['thread.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.k.v1.space)['thread.json']['post']>[0]
        options?: Parameters<(typeof client.k.v1.space)['thread.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.k.v1.space)['thread.json']['post']>[0]
            options?: Parameters<(typeof client.k.v1.space)['thread.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k.v1.space['thread.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}

export function getPostKV1SpaceThreadCommentJsonKey() {
  return ['k', '/k/v1/space/thread/comment.json', 'POST'] as const
}

export function usePostKV1SpaceThreadCommentJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.space.thread)['comment.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.space.thread)['comment.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.k.v1.space.thread)['comment.json']['post']>[0]
      options?: Parameters<(typeof client.k.v1.space.thread)['comment.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKV1SpaceThreadCommentJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.space.thread)['comment.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.k.v1.space.thread)['comment.json']['post']>[0]
        options?: Parameters<(typeof client.k.v1.space.thread)['comment.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.k.v1.space.thread)['comment.json']['post']>[0]
            options?: Parameters<(typeof client.k.v1.space.thread)['comment.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k.v1.space.thread['comment.json'].post(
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

export function getGetKV1SpacesStatisticsJsonKey(
  options?: Parameters<(typeof client.k.v1.spaces)['statistics.json']['get']>[0],
) {
  const { headers: _a, fetch: _b, throwHttpError: _c, ...keyArgs } = options ?? {}
  return ['k', '/k/v1/spaces/statistics.json', keyArgs] as const
}

export function useGetKV1SpacesStatisticsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.spaces)['statistics.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.spaces)['statistics.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.k.v1.spaces)['statistics.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1SpacesStatisticsJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWR<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.spaces)['statistics.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.spaces['statistics.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function useImmutableGetKV1SpacesStatisticsJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.spaces)['statistics.json']['get']>>['error'],
    null
  >,
>(options?: {
  swr?: SWRConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.spaces)['statistics.json']['get']>>,
      { error: null }
    >['data'],
    TError
  > & { swrKey?: Key; enabled?: boolean }
  options?: Parameters<(typeof client.k.v1.spaces)['statistics.json']['get']>[0]
}) {
  const { swr: swrOptions, options: clientOptions } = options ?? {}
  const { swrKey: customKey, enabled, ...restSwrOptions } = swrOptions ?? {}
  const swrKey =
    enabled !== false
      ? customKey === undefined
        ? getGetKV1SpacesStatisticsJsonKey(clientOptions)
        : customKey
      : null
  return {
    swrKey,
    ...useSWRImmutable<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.spaces)['statistics.json']['get']>>,
        { error: null }
      >['data'],
      TError
    >(
      swrKey,
      async () => {
        const { data, error } = await client.k.v1.spaces['statistics.json'].get(clientOptions)
        if (error) throw error
        return data
      },
      restSwrOptions,
    ),
  }
}

export function getPostKV1TemplateSpaceJsonKey() {
  return ['k', '/k/v1/template/space.json', 'POST'] as const
}

export function usePostKV1TemplateSpaceJson<
  TError = Exclude<
    Awaited<ReturnType<(typeof client.k.v1.template)['space.json']['post']>>['error'],
    null
  >,
>(options?: {
  mutation?: SWRMutationConfiguration<
    Extract<
      Awaited<ReturnType<(typeof client.k.v1.template)['space.json']['post']>>,
      { error: null }
    >['data'],
    TError,
    Key,
    {
      body: Parameters<(typeof client.k.v1.template)['space.json']['post']>[0]
      options?: Parameters<(typeof client.k.v1.template)['space.json']['post']>[1]
    }
  > & { swrKey?: Key; throwOnError?: boolean }
}) {
  const { mutation: mutationOptions } = options ?? {}
  const { swrKey: customKey, ...restMutationOptions } = mutationOptions ?? {}
  const swrKey = customKey ?? getPostKV1TemplateSpaceJsonKey()
  return {
    swrKey,
    ...useSWRMutation<
      Extract<
        Awaited<ReturnType<(typeof client.k.v1.template)['space.json']['post']>>,
        { error: null }
      >['data'],
      TError,
      Key,
      {
        body: Parameters<(typeof client.k.v1.template)['space.json']['post']>[0]
        options?: Parameters<(typeof client.k.v1.template)['space.json']['post']>[1]
      }
    >(
      swrKey,
      async (
        _key: Key,
        {
          arg,
        }: {
          arg: {
            body: Parameters<(typeof client.k.v1.template)['space.json']['post']>[0]
            options?: Parameters<(typeof client.k.v1.template)['space.json']['post']>[1]
          }
        },
      ) => {
        const { data, error } = await client.k.v1.template['space.json'].post(arg.body, arg.options)
        if (error) throw error
        return data
      },
      restMutationOptions,
    ),
  }
}
