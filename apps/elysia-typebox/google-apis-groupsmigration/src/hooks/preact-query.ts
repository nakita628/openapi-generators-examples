import { useMutation, mutationOptions } from '@tanstack/preact-query'
import type { UseMutationOptions, QueryClient } from '@tanstack/preact-query'
import { client } from '../lib'

export function getGroupsKey() {
  return ['groups'] as const
}

export function getPostGroupsV1GroupsGroupIdArchiveMutationKey() {
  return ['groups', '/groups/v1/groups/{groupId}/archive', 'POST'] as const
}

export function getPostGroupsV1GroupsGroupIdArchiveMutationOptions<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups.v1.groups>['archive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(params: Parameters<typeof client.groups.v1.groups>[0]) {
  return mutationOptions<
    Extract<
      Awaited<ReturnType<ReturnType<typeof client.groups.v1.groups>['archive']['post']>>,
      { error: null }
    >['data'],
    TError,
    {
      body?: Parameters<ReturnType<typeof client.groups.v1.groups>['archive']['post']>[0]
      options?: Parameters<ReturnType<typeof client.groups.v1.groups>['archive']['post']>[1]
    },
    TOnMutateResult
  >({
    mutationKey: getPostGroupsV1GroupsGroupIdArchiveMutationKey(),
    mutationFn: async ({ body, options }) => {
      const { data, error } = await client.groups.v1.groups(params).archive.post(body, options)
      if (error) throw error
      return data
    },
  })
}

export function usePostGroupsV1GroupsGroupIdArchive<
  TError = Exclude<
    Awaited<ReturnType<ReturnType<typeof client.groups.v1.groups>['archive']['post']>>['error'],
    null
  >,
  TOnMutateResult = unknown,
>(
  params: Parameters<typeof client.groups.v1.groups>[0],
  options?: {
    mutation?: Omit<
      UseMutationOptions<
        Extract<
          Awaited<ReturnType<ReturnType<typeof client.groups.v1.groups>['archive']['post']>>,
          { error: null }
        >['data'],
        TError,
        {
          body?: Parameters<ReturnType<typeof client.groups.v1.groups>['archive']['post']>[0]
          options?: Parameters<ReturnType<typeof client.groups.v1.groups>['archive']['post']>[1]
        },
        TOnMutateResult
      >,
      'mutationFn'
    >
  },
  queryClient?: QueryClient,
) {
  const { mutation } = options ?? {}
  const mutationDefaults = getPostGroupsV1GroupsGroupIdArchiveMutationOptions<
    TError,
    TOnMutateResult
  >(params)
  return useMutation(
    {
      ...mutation,
      ...mutationDefaults,
      mutationKey: mutation?.mutationKey ?? mutationDefaults.mutationKey,
    },
    queryClient,
  )
}
